import dotenv from 'dotenv';
import https from 'https';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim().replace(/^["']|["']$/g, '') : '';
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`;

const promptText = 'Generate 1 question about React in JSON format: [{"question":"What is React?","options":["Library","Language","DB","OS"],"answer":"Library","explanation":"React is a UI library."}]';

const payload = {
  contents: [
    {
      parts: [{ text: promptText }]
    }
  ]
};

const postData = JSON.stringify(payload);

const req = https.request(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
}, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('STATUS CODE:', res.statusCode);
    console.log('BODY:', body.substring(0, 300));
  });
});

req.on('error', (err) => {
  console.error('HTTPS ERROR:', err);
});

req.write(postData);
req.end();
