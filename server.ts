import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config({ path: '.env.local' });
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '64kb' }));

// Minimal in-memory sliding-window rate limiter for AI Mentor endpoint (20 req / 10 min per IP)
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 20;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) return false;
  recent.push(now);
  rateBuckets.set(ip, recent);
  return true;
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    supabaseConfigured: Boolean(
      process.env.VITE_SUPABASE_URL?.trim() || process.env.SUPABASE_URL?.trim()
    ),
  });
});

app.post('/api/mentor', async (req, res) => {
  const ip = String(req.ip || req.socket.remoteAddress || 'unknown');
  if (!checkRateLimit(ip)) {
    res.status(429).json({
      error: 'Too many requests. Please pause for a few minutes and try again.',
    });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({
      error:
        'AI Mentor is not configured on the server yet (GEMINI_API_KEY missing). Core OYL features work completely offline.',
    });
    return;
  }

  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
  const summaryContext =
    typeof req.body?.contextSummary === 'string'
      ? req.body.contextSummary.trim().slice(0, 1200)
      : '';

  if (prompt.length < 4 || prompt.length > 1000) {
    res.status(400).json({
      error: 'Please enter a question between 4 and 1,000 characters.',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        summaryContext
          ? `User-approved progress snapshot (no private journals shared):\n${summaryContext}\n\nUser request:\n${prompt}`
          : prompt,
      ],
      config: {
        systemInstruction:
          'You are a calm, practical personal development coach inside OYL (Own Your Life). Give concise, realistic, actionable advice under 180 words for habits, goals, planning, reflection, and avoiding burnout. Never ask for passwords or sensitive personal information.',
      },
    });

    const text = response.text?.trim() || 'I could not generate a suggestion right now.';
    res.json({ reply: text });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'AI Mentor request failed.';
    res.status(502).json({ error: `AI service error: ${message}` });
  }
});

// Serve production Vite build
const distDir = path.join(__dirname, 'dist');
app.use(express.static(distDir));
app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`OYL server listening on http://localhost:${PORT}`);
});
