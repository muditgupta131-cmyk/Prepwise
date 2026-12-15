import { describe, it, expect } from 'vitest';
import { generateQuiz } from './generateQuiz.js';

describe('generateQuiz', () => {
  it('returns 400 when no file is sent', async () => {
    const result = await generateQuiz({ file: null, fields: {} });
    expect(result.status).toBe(400);
  });

  it('returns 500 when the API key is missing', async () => {
    process.env.GEMINI_API_KEY = '';
    const file = { buffer: Buffer.from('some notes'), mimetype: 'text/plain' };
    const result = await generateQuiz({ file, fields: {} });
    expect(result.status).toBe(500);
  });
});
