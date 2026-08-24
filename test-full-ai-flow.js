import dotenv from 'dotenv';
import https from 'https';

dotenv.config();

let apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim().replace(/^["']|["']$/g, '') : '';
console.log('Testing full AI Quiz Generation flow...');
console.log('API Key present:', apiKey ? 'YES (' + apiKey.substring(0, 8) + '...)' : 'NO');

const studyMaterial = `
React is an open-source JavaScript library developed by Meta for building user interfaces based on components.
React uses a virtual DOM to optimize rendering performance.
React components manage their own internal state using the useState hook.
Props are read-only properties passed from parent components to child components in React.
JSX stands for JavaScript XML and allows developers to write HTML-like markup directly inside JavaScript files.
`;

const numQuestions = 5;
const promptText = `
You are an expert educational tutor. Analyze the provided study material and generate exactly ${numQuestions} multiple-choice questions (MCQs).

STRICT RULES:
1. Base questions strictly ONLY on the provided study content.
2. Provide exactly ${numQuestions} questions.
3. Return the response ONLY as a raw JSON array without any markdown formatting or markdown code blocks (NO \`\`\`json or \`\`\` wrapping).
4. Each object in the array MUST strictly follow this JSON schema:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "answer": "Option B",
    "explanation": "Brief clear explanation of why Option B is correct based on the material."
  }
]
5. Make sure "answer" exactly matches one of the string items inside "options".

STUDY MATERIAL TEXT:
${studyMaterial}
`;

const requestPayload = {
  contents: [
    {
      parts: [{ text: promptText }]
    }
  ]
};

const postData = JSON.stringify(requestPayload);
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`;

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
    console.log('API STATUS CODE:', res.statusCode);
    if (res.statusCode === 200) {
      try {
        const json = JSON.parse(body);
        const text = json.candidates[0].content.parts[0].text;
        console.log('\nSUCCESSFULLY GENERATED AI QUIZ:');
        console.log(text.substring(0, 400) + '...\n');
        
        let cleaned = text.trim();
        if (cleaned.startsWith('```json')) cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
        if (cleaned.startsWith('```')) cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
        const questions = JSON.parse(cleaned);
        console.log(`Parsed ${questions.length} questions cleanly!`);
      } catch (err) {
        console.error('Parse error:', err);
      }
    } else {
      console.error('ERROR RESPONSE:', body);
    }
  });
});

req.on('error', err => console.error('REQUEST ERROR:', err));
req.write(postData);
req.end();
