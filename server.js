import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import https from 'https';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Enable CORS for frontend communication and JSON body parsing
app.use(cors());
app.use(express.json());

// Configure Multer for in-memory file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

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

// Simple helper function to send HTTPS POST request to Google Gemini API
// Tried in order: a model that is overloaded (503) or rate-limited (429) falls through to the next one
// shortcut: model list is hard-coded; move to .env if it needs changing without a code edit
const GEMINI_MODELS = ['gemini-3.6-flash', 'gemini-3-flash-preview', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-flash-lite-latest'];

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

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'PrepWise backend server is running' });
});

// Main Endpoint: Generate Quiz from uploaded study material
app.post('/api/generate-quiz', upload.single('file'), async (req, res) => {
  try {
    dotenv.config({ override: true });

    const numQuestions = parseInt(req.body.numQuestions) || 5;
    // Whitelist difficulty; cap and flatten the free-text focus topic before it goes into the prompt
    const difficulty = ['easy', 'medium', 'hard'].includes(req.body.difficulty) ? req.body.difficulty : 'medium';
    const focusTopic = String(req.body.focusTopic || '').replace(/\s+/g, ' ').trim().slice(0, 200);
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'Please upload a study document or image.' });
    }

    let apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : '';
    apiKey = apiKey.replace(/^["']|["']$/g, '');

    if (!apiKey) {
      return res.status(500).json({ error: 'API key is missing in .env file.' });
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
      return res.status(502).json({ error: `AI service unavailable (${lastProblem.replace(/\.$/, '')}). Please try again in a minute.` });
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
      return res.status(502).json({ error: 'The AI returned no usable questions. Please try again.' });
    }
    res.json({ success: true, questions });
  } catch (error) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ error: 'Failed to generate quiz from material.' });
  }
});

// Start Express server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`PrepWise backend server running on port ${PORT}`);
});
