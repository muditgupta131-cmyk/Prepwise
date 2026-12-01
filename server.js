import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import { generateQuiz, MAX_FILE_SIZE } from './lib/generateQuiz.js';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Enable CORS for frontend communication and JSON body parsing
app.use(cors());
app.use(express.json());

// Configure Multer for in-memory file uploads
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_FILE_SIZE } });

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'PrepWise backend server is running' });
});

// Main Endpoint: Generate Quiz from uploaded study material (logic lives in lib/generateQuiz.js,
// shared with the Vercel function in api/generate-quiz.js)
app.post('/api/generate-quiz', (req, res) => {
  upload.single('file')(req, res, async (err) => {
    if (err) {
      const tooLarge = err.code === 'LIMIT_FILE_SIZE';
      return res.status(tooLarge ? 413 : 400).json({
        error: tooLarge ? 'File is too large. Please upload a file under 15MB.' : 'Could not read the uploaded file.'
      });
    }
    dotenv.config({ override: true });
    const { status, body } = await generateQuiz({ file: req.file, fields: req.body || {} });
    res.status(status).json(body);
  });
});

// Start Express server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`PrepWise backend server running on port ${PORT}`);
});
