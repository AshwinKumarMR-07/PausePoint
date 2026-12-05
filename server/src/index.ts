import cors from 'cors';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeWithGeminiOrFallback } from './services/geminiAnalyzer.js';
import { inspectUrlStructure } from './services/urlInspector.js';
import { AnalyzeRequestSchema, CheckUrlRequestSchema } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from repo root or server directory without failing if absent
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const HOST = '0.0.0.0';

app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

const allowedOrigin = process.env.CORS_ORIGIN?.trim();
app.use(
  cors({
    origin: allowedOrigin ? allowedOrigin.split(',').map((o) => o.trim()) : true,
  }),
);
app.use(express.json({ limit: '64kb' }));

// Lightweight in-memory sliding window rate limiter (no message content stored)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 40;

function apiRateLimiter(req: Request, res: Response, next: NextFunction): void {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    next();
    return;
  }

  if (bucket.count >= RATE_MAX_REQUESTS) {
    res.status(429).json({
      error: 'Too many requests. Please pause for a moment before submitting again.',
    });
    return;
  }

  bucket.count += 1;
  next();
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'pausepoint-api',
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    model: process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/analyze', apiRateLimiter, async (req: Request, res: Response) => {
  const parsed = AnalyzeRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid analysis request payload.',
      details: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
    return;
  }

  try {
    // Do NOT log or persist req.body.content to protect user privacy
    const result = await analyzeWithGeminiOrFallback(parsed.data);
    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    res.status(500).json({
      error: `Failed to analyze submission: ${message}`,
    });
  }
});

app.post('/api/check-url', apiRateLimiter, (req: Request, res: Response) => {
  const parsed = CheckUrlRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid URL check payload.',
    });
    return;
  }

  try {
    const result = inspectUrlStructure(parsed.data.url);
    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to inspect URL structure.';
    res.status(400).json({ error: message });
  }
});

// Serve built frontend in production
const clientDistPath = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api/')) {
      next();
      return;
    }
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

app.listen(PORT, HOST, () => {
  console.log(`PausePoint server bound to ${HOST}:${PORT}`);
  console.log(`Local: http://localhost:${PORT}`);
});
