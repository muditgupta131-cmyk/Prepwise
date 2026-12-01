// Vercel serverless function: POST /api/generate-quiz (same contract as server.js for local dev)
// Needs GEMINI_API_KEY in the Vercel project's environment variables.
// shortcut: Vercel caps request bodies at ~4.5MB, so larger uploads fail there (local server allows 15MB)
import { generateQuiz, readMultipart } from '../lib/generateQuiz.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST.' });
  }

  let upload;
  try {
    upload = await readMultipart(req);
  } catch {
    return res.status(400).json({ error: 'Please upload the study material as a file.' });
  }
  if (upload.tooLarge) {
    return res.status(413).json({ error: 'File is too large. Please upload a file under 15MB.' });
  }

  const { status, body } = await generateQuiz({ file: upload.file, fields: upload.fields });
  res.status(status).json(body);
}
