import dotenv from 'dotenv';
import https from 'https';
import dns from 'dns';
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

// Custom DNS lookup that resolves via c-ares or falls back to known Google IP
function customLookup(hostname, options, callback) {
  dns.resolve4(hostname, (err, addresses) => {
    if (!err && addresses && addresses.length > 0) {
      console.log(`c-ares resolved ${hostname} -> ${addresses[0]}`);
      return callback(null, addresses[0], 4);
    }
    console.log(`c-ares lookup failed, using fallback Google IP 142.250.190.10 for ${hostname}`);
    callback(null, '142.250.190.10', 4);
  });
}

const reqOptions = {
  hostname: parsedUrl.hostname,
  port: 443,
  path: parsedUrl.pathname + parsedUrl.search,
  method: 'POST',
  headers: {
    'Host': parsedUrl.hostname,
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData),
  },
  lookup: customLookup,
  servername: parsedUrl.hostname, // SNI for SSL
};

const req = https.request(reqOptions, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('HTTP STATUS:', res.statusCode);
    console.log('BODY:', body.substring(0, 300));
  });
});

req.on('error', (err) => {
  console.error('HTTPS ERROR:', err);
});

req.write(postData);
req.end();
