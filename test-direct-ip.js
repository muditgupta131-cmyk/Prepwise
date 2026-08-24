import dotenv from 'dotenv';
import https from 'https';
import { URL } from 'url';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim().replace(/^["']|["']$/g, '') : '';
const urlString = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`;

const promptText = 'Generate 1 question about React in JSON array format: [{"question":"What is React?","options":["Library","Language","DB","OS"],"answer":"Library","explanation":"React is a UI library."}]';

const payload = {
  contents: [
    {
      parts: [{ text: promptText }]
    }
  ]
};

const postData = JSON.stringify(payload);
const parsedUrl = new URL(urlString);

// List of Google's direct IPv4 addresses for generativelanguage.googleapis.com
const googleIps = ['172.217.118.4', '142.250.190.10', '142.250.191.234', '172.217.16.202'];

async function testDirectIp(ip) {
  return new Promise((resolve) => {
    const reqOptions = {
      hostname: ip, // Direct IP - zero DNS lookup needed!
      port: 443,
      path: parsedUrl.pathname + parsedUrl.search,
      method: 'POST',
      headers: {
        'Host': parsedUrl.hostname,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
      servername: parsedUrl.hostname, // SNI for TLS SSL
      timeout: 10000,
    };

    const req = https.request(reqOptions, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        console.log(`[IP ${ip}] HTTP ${res.statusCode}:`, body.substring(0, 200));
        resolve(res.statusCode === 200);
      });
    });

    req.on('error', (err) => {
      console.log(`[IP ${ip}] ERROR:`, err.message);
      resolve(false);
    });

    req.write(postData);
    req.end();
  });
}

async function run() {
  for (const ip of googleIps) {
    const ok = await testDirectIp(ip);
    if (ok) {
      console.log('DIRECT IP CONNECTION SUCCESSFUL!');
      break;
    }
  }
}

run();
