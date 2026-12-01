// Quiz generation shared by the local Express server (server.js) and the Vercel function (api/generate-quiz.js)
import https from 'https';
import busboy from 'busboy';
// Import the library file directly: the package entry runs debug code when loaded from ESM/bundlers
import pdfParse from 'pdf-parse/lib/pdf-parse.js';

export const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB, same limit as the frontend

// Tried in order: a model that is overloaded (503) or rate-limited (429) falls through to the next one
// shortcut: model list is hard-coded; move to an env var if it needs changing without a code edit
const GEMINI_MODELS = ['gemini-3.6-flash', 'gemini-3-flash-preview', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-flash-lite-latest'];

// pdf-parse 1.1.x fails the first 1-2 parses in a fresh process ("bad XRef entry"), then works: retry
async function parsePdf(buffer, attempts = 3) {
  for (let i = 1; ; i++) {
    try {
      return await pdfParse(buffer);
    } catch (err) {
      if (i >= attempts) throw err;
    }
  }
}

function callGeminiAPI(apiKey, promptText, imagePart, model) {
  return new Promise((resolve, reject) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const partsArray = [];
    if (imagePart) {
      partsArray.push({ inline_data: { mime_type: imagePart.mimeType, data: imagePart.data } });
    }
    partsArray.push({ text: promptText });

    const payload = JSON.stringify({
      contents: [{ parts: partsArray }],
      generationConfig: { responseMimeType: 'application/json' } // forces well-formed JSON
    });

    const req = https.request(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(e);
        }
      });
    });

    req.setTimeout(25000, () => req.destroy(new Error(`${model} timed out`)));
    req.on('error', err => reject(err));
    req.write(payload);
    req.end();
  });
}

// Read a multipart upload (one file + text fields) from a raw Node request. Used by the Vercel function.
export function readMultipart(req) {
  return new Promise((resolve, reject) => {
    const fields = {};
    let file = null;
    let tooLarge = false;
    let bb;
    try {
      bb = busboy({ headers: req.headers, limits: { files: 1, fileSize: MAX_FILE_SIZE } });
    } catch (err) {
      return reject(err); // not multipart
    }
    bb.on('field', (name, value) => { fields[name] = value; });
    bb.on('file', (name, stream, info) => {
      const chunks = [];
      stream.on('data', (c) => chunks.push(c));
      stream.on('limit', () => { tooLarge = true; });
      stream.on('end', () => {
        if (name === 'file') file = { buffer: Buffer.concat(chunks), mimetype: info.mimeType || 'application/octet-stream' };
      });
    });
    bb.on('close', () => resolve({ fields, file, tooLarge }));
    bb.on('error', reject);
    req.pipe(bb);
  });
}

// Returns { status, body } so both servers can send it as JSON
export async function generateQuiz({ file, fields }) {
  try {
    const numQuestions = Math.min(Math.max(parseInt(fields.numQuestions) || 5, 1), 20);
    // Whitelist difficulty; cap and flatten the free-text focus topic before it goes into the prompt
    const difficulty = ['easy', 'medium', 'hard'].includes(fields.difficulty) ? fields.difficulty : 'medium';
    const focusTopic = String(fields.focusTopic || '').replace(/\s+/g, ' ').trim().slice(0, 200);

    if (!file) {
      return { status: 400, body: { error: 'Please upload a study document or image.' } };
    }

    const apiKey = (process.env.GEMINI_API_KEY || '').trim().replace(/^["']|["']$/g, '');
    if (!apiKey) {
      return { status: 500, body: { error: 'Quiz generation is not set up yet: GEMINI_API_KEY is missing on the server.' } };
    }

    let studyContent = '';
    let imagePart = null;
    const mimeType = file.mimetype.toLowerCase();

    // Handle PDF, Image, or Text file types
    if (mimeType === 'application/pdf') {
      const pdfData = await parsePdf(file.buffer);
      studyContent = pdfData.text;
    } else if (mimeType.startsWith('image/')) {
      imagePart = {
        data: file.buffer.toString('base64'),
        mimeType: mimeType === 'image/jpg' ? 'image/jpeg' : mimeType
      };
    } else {
      studyContent = file.buffer.toString('utf-8');
    }

    // Prompt for MCQ generation
    const promptText = `
You are an expert tutor. Create exactly ${numQuestions} multiple-choice questions (MCQs) from this study material.
Difficulty: ${difficulty}.${focusTopic ? ` Focus especially on: ${focusTopic}.` : ''}

Return ONLY a JSON array formatted like this:
[
  {
    "question": "Question text?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "answer": "Option A",
    "explanation": "Why Option A is correct."
  }
]

STUDY MATERIAL:
${studyContent || 'SEE ATTACHED IMAGE.'}
`;

    // Call Gemini API
    let apiResponse = null;
    let lastProblem = '';
    for (const model of GEMINI_MODELS) {
      try {
        const r = await callGeminiAPI(apiKey, promptText, imagePart, model);
        if (r.candidates && r.candidates[0]) { apiResponse = r; break; }
        lastProblem = r.error ? r.error.message : 'empty response';
        console.warn(`Gemini ${model}: ${lastProblem}`);
        if (r.error && ![429, 500, 503].includes(r.error.code)) break; // e.g. bad key: other models won't help
      } catch (err) {
        lastProblem = err.message;
        console.warn(`Gemini ${model}: ${lastProblem}`);
      }
    }

    if (!apiResponse) {
      return { status: 502, body: { error: `AI service unavailable (${lastProblem.replace(/\.$/, '')}). Please try again in a minute.` } };
    }

    let rawText = apiResponse.candidates[0].content.parts[0].text.trim();

    // Clean markdown code blocks if present
    if (rawText.startsWith('```json')) {
      rawText = rawText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (rawText.startsWith('```')) {
      rawText = rawText.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }

    // Keep only well-formed MCQs, so a bad item can't break the quiz page
    const parsed = JSON.parse(rawText);
    const questions = (Array.isArray(parsed) ? parsed : parsed.questions || []).filter(
      (q) => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length >= 2 && q.options.includes(q.answer)
    );
    if (questions.length === 0) {
      return { status: 502, body: { error: 'The AI returned no usable questions. Please try again.' } };
    }
    return { status: 200, body: { success: true, questions } };
  } catch (error) {
    console.error('Error generating quiz:', error);
    return { status: 500, body: { error: 'Failed to generate quiz from material.' } };
  }
}
