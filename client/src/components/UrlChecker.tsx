import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Info,
  Link2,
  Loader2,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { SAMPLE_URLS } from '../data/samples';
import { checkUrlSafety } from '../services/api';
import type { UrlCheckResult } from '../types/scam';

interface UrlCheckerProps {
  initialUrl?: string;
}

export function UrlChecker({ initialUrl = '' }: UrlCheckerProps) {
  const [urlInput, setUrlInput] = useState(initialUrl);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<UrlCheckResult | null>(null);

  useEffect(() => {
    if (initialUrl) {
      setUrlInput(initialUrl);
      void runCheck(initialUrl);
    }
  }, [initialUrl]);

  async function runCheck(targetUrl: string) {
    const trimmed = targetUrl.trim();
    if (!trimmed) {
      setError('Please enter a URL to inspect.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await checkUrlSafety(trimmed);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to inspect URL.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runCheck(urlInput);
  };

  const levelBadgeStyles: Record<UrlCheckResult['structural_risk_level'], string> = {
    HIGH_RISK: 'border-rose-200 bg-rose-50 text-rose-800',
    SUSPICIOUS: 'border-amber-200 bg-amber-50 text-amber-800',
    LOW_CONCERN: 'border-sky-200 bg-sky-50 text-sky-800',
    NO_OBVIOUS_RED_FLAGS: 'border-slate-200 bg-slate-100 text-slate-800',
  };

  const levelLabels: Record<UrlCheckResult['structural_risk_level'], string> = {
    HIGH_RISK: 'High Structural Risk',
    SUSPICIOUS: 'Suspicious Structure',
    LOW_CONCERN: 'Minor Structural Signals',
    NO_OBVIOUS_RED_FLAGS: 'No Obvious Structural Red Flags',
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A437]/40 bg-[#D4A437]/10 px-3 py-1 text-xs font-semibold text-[#E6B84D]">
          <Link2 className="h-3.5 w-3.5" />
          Lexical & Structural URL Inspector
        </div>
        <h1 className="font-display text-3xl font-bold text-white">URL Safety Checker</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          Paste any link received via SMS, WhatsApp, or email before opening it. PausePoint inspects
          the URL syntax for lookalike brand spoofing, Punycode, shortened redirects, IP hosts, and
          malicious <code className="text-[#E6B84D]">.apk</code> downloads.
        </p>
      </div>

      <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="url-input" className="block text-sm font-semibold text-[#0B172E]">
              Suspicious URL or Link
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="url-input"
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="e.g., http://sbi-kyc-verify-portal.xyz/pan-update"
                className="w-full flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D4A437] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A437]/30"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B172E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#132547] disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Inspecting…
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="h-4 w-4 text-[#E6B84D]" />
                      Inspect URL
                    </>
                  )}
                </button>
                {result && (
                  <button
                    type="button"
                    onClick={() => {
                      setUrlInput('');
                      setResult(null);
                      setError(null);
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-3.5 py-3 text-slate-600 hover:bg-slate-100"
                    title="Clear URL"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-500">Test examples:</span>
            {SAMPLE_URLS.map((item) => (
              <button
                key={item.url}
                type="button"
                onClick={() => {
                  setUrlInput(item.url);
                  void runCheck(item.url);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-[#D4A437] hover:bg-amber-50/40"
              >
                {item.label}
              </button>
            ))}
          </div>
        </form>

        {error && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {result && (
          <div className="animate-fade-up mt-8 space-y-6 border-t border-slate-200 pt-6">
            {/* Limitation Notice */}
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                <p className="font-semibold">Transparent Inspection Boundary</p>
                <p className="mt-0.5 text-amber-900">{result.limitation_notice}</p>
              </div>
            </div>

            {/* Summary Header */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-bold ${
                      levelBadgeStyles[result.structural_risk_level]
                    }`}
                  >
                    {levelLabels[result.structural_risk_level]}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    Structural Risk Score: {result.structural_risk_score}/100
                  </span>
                </div>
                <p className="break-all font-mono text-sm font-medium text-[#0B172E]">
                  {result.normalized_url}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="font-display text-3xl font-extrabold text-[#0B172E]">
                  {result.structural_risk_score}
                  <span className="text-base font-medium text-slate-400">/100</span>
                </div>
              </div>
            </div>

            {/* Parsed Components */}
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B172E]">
                Parsed URL Components
              </h3>
              <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  ['Protocol', result.parsed_components.protocol],
                  ['Hostname', result.parsed_components.hostname],
                  ['Top-Level Domain', result.parsed_components.tld],
                  ['Subdomains', String(result.parsed_components.subdomain_count)],
                  ['Port', result.parsed_components.port],
                  ['Path', result.parsed_components.pathname],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {label}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs font-medium text-slate-900">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Structural Findings */}
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B172E]">
                Structural Findings ({result.findings.length})
              </h3>
              <div className="mt-2.5 space-y-2.5">
                {result.findings.map((finding, idx) => {
                  const iconMap = {
                    danger: <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />,
                    warning: <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />,
                    pass: <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />,
                    info: <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />,
                  };
                  const borderMap = {
                    danger: 'border-rose-200 bg-rose-50/50',
                    warning: 'border-amber-200 bg-amber-50/50',
                    pass: 'border-emerald-200 bg-emerald-50/40',
                    info: 'border-slate-200 bg-slate-50',
                  };

                  return (
                    <div
                      key={`${finding.check}-${idx}`}
                      className={`flex items-start gap-3 rounded-xl border p-3.5 ${borderMap[finding.status]}`}
                    >
                      {iconMap[finding.status]}
                      <div>
                        <p className="text-sm font-semibold text-[#0B172E]">{finding.check}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                          {finding.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
