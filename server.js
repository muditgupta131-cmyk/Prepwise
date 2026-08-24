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

// Simple helper function to send HTTPS POST request to Google Gemini API
function callGeminiAPI(apiKey, promptText, imagePart) {
  return new Promise((resolve, reject) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`;

    const partsArray = [];
    if (imagePart) {
      partsArray.push({ inline_data: { mime_type: imagePart.mimeType, data: imagePart.data } });
    }
    partsArray.push({ text: promptText });

    const payload = JSON.stringify({
      contents: [{ parts: partsArray }]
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
      const pdfData = await pdfParse(file.buffer);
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
    const apiResponse = await callGeminiAPI(apiKey, promptText, imagePart);

    if (!apiResponse.candidates || !apiResponse.candidates[0]) {
      return res.status(500).json({ error: 'Failed to generate questions from AI.' });
    }

    let rawText = apiResponse.candidates[0].content.parts[0].text.trim();

    // Clean markdown code blocks if present
    if (rawText.startsWith('```json')) {
      rawText = rawText.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (rawText.startsWith('```')) {
      rawText = rawText.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }

    const questions = JSON.parse(rawText);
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
