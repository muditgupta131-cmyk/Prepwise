import dotenv from 'dotenv';
import https from 'https';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim().replace(/^["']|["']$/g, '') : '';
console.log('Testing key prefix:', apiKey.substring(0, 10) + '...');

const promptText = 'Generate 1 question about React in JSON array format: [{"question":"What is React?","options":["Library","Language","DB","OS"],"answer":"Library","explanation":"React is a UI library."}]';

const payload = {
  contents: [
    {
      parts: [{ text: promptText }]
    }
  ]
};

const postData = JSON.stringify(payload);

const modelsToTest = [
  'gemini-1.5-flash',
  'gemini-1.5-flash-latest',
  'gemini-1.5-pro',
  'gemini-2.0-flash-exp',
  'gemini-2.0-flash'
];

async function testModel(model) {
  return new Promise((resolve) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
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
        console.log(`[${model}] HTTP ${res.statusCode}:`, body.substring(0, 150));
        resolve();
      });
    });
    req.on('error', (err) => {
      console.log(`[${model}] ERROR:`, err.message);
      resolve();
    });
    req.write(postData);
    req.end();
  });
}

async function run() {
  for (const m of modelsToTest) {
    await testModel(m);
  }
}

run();
