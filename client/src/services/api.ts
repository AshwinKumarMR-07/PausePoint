import type { AnalyzePayload, HealthStatus, ScamAnalysisResult, UrlCheckResult } from '../types/scam';

const API_BASE = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || '';

async function handleJsonResponse<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      (data && typeof data.error === 'string' && data.error) ||
      `Request failed with HTTP ${response.status}`;
    throw new Error(message);
  }
  return data as T;
}

export async function fetchHealthStatus(): Promise<HealthStatus> {
  const res = await fetch(`${API_BASE}/api/health`);
  return handleJsonResponse<HealthStatus>(res);
}

export async function analyzeSuspiciousContent(payload: AnalyzePayload): Promise<ScamAnalysisResult> {
  const res = await fetch(`${API_BASE}/api/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleJsonResponse<ScamAnalysisResult>(res);
}

export async function checkUrlSafety(url: string): Promise<UrlCheckResult> {
  const res = await fetch(`${API_BASE}/api/check-url`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  return handleJsonResponse<UrlCheckResult>(res);
}
