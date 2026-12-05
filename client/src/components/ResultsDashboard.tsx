import {
  AlertOctagon,
  AlertTriangle,
  Brain,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Link2,
  MessageSquareOff,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Fragment, useState, type ReactNode } from 'react';
import type { RiskLevel, ScamAnalysisResult, SuspiciousPhrase } from '../types/scam';

interface ResultsDashboardProps {
  submittedContent: string;
  result: ScamAnalysisResult;
  onAnalyzeAnother: () => void;
  onInspectUrl: (url: string) => void;
}

const RISK_STYLES: Record<
  RiskLevel,
  {
    badge: string;
    ringStroke: string;
    banner: string;
    label: string;
  }
> = {
  CRITICAL: {
    badge: 'bg-rose-600 text-white border-rose-700',
    ringStroke: '#e11d48',
    banner: 'border-rose-200 bg-rose-50 text-rose-950',
    label: 'CRITICAL RISK',
  },
  HIGH: {
    badge: 'bg-orange-600 text-white border-orange-700',
    ringStroke: '#ea580c',
    banner: 'border-orange-200 bg-orange-50 text-orange-950',
    label: 'HIGH RISK',
  },
  MEDIUM: {
    badge: 'bg-amber-500 text-[#081021] border-amber-600',
    ringStroke: '#d97706',
    banner: 'border-amber-200 bg-amber-50 text-amber-950',
    label: 'MEDIUM RISK',
  },
  LOW: {
    badge: 'bg-emerald-600 text-white border-emerald-700',
    ringStroke: '#059669',
    banner: 'border-emerald-200 bg-emerald-50 text-emerald-950',
    label: 'LOW RISK',
  },
};

function highlightSubmittedText(
  text: string,
  phrases: SuspiciousPhrase[],
  onSelectPhrase: (phrase: SuspiciousPhrase) => void,
): ReactNode {
  if (!phrases.length) return text;

  const uniquePhrases = phrases
    .filter((p) => p.phrase.trim().length >= 3)
    .sort((a, b) => b.phrase.length - a.phrase.length);

  if (!uniquePhrases.length) return text;

  const escaped = uniquePhrases.map((p) =>
    p.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    const matched = uniquePhrases.find(
      (p) => p.phrase.toLowerCase() === part.toLowerCase(),
    );
    if (!matched) {
      return <Fragment key={idx}>{part}</Fragment>;
    }
    return (
      <button
        key={idx}
        type="button"
        onClick={() => onSelectPhrase(matched)}
        title={`${matched.category.replace('_', ' ')}: ${matched.explanation}`}
        className="mx-0.5 inline rounded bg-rose-100 px-1.5 py-0.5 font-medium text-rose-900 underline decoration-rose-400 decoration-wavy underline-offset-2 transition hover:bg-rose-200"
      >
        {part}
      </button>
    );
  });
}

export function ResultsDashboard({
  submittedContent,
  result,
  onAnalyzeAnother,
  onInspectUrl,
}: ResultsDashboardProps) {
  const [selectedPhrase, setSelectedPhrase] = useState<SuspiciousPhrase | null>(
    result.suspicious_phrases[0] ?? null,
  );
  const [copiedReply, setCopiedReply] = useState(false);

  const style = RISK_STYLES[result.risk_level];
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (result.risk_score / 100) * circumference;

  const handleCopySafeReply = async () => {
    try {
      await navigator.clipboard.writeText(result.safe_reply.suggested_message);
      setCopiedReply(true);
      setTimeout(() => setCopiedReply(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section className="animate-fade-up mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Action & Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {result.analysis_mode === 'gemini_ai' ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" />
              Live Gemini AI Analysis ({result.model_used})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-200">
              <AlertTriangle className="h-3.5 w-3.5" />
              Demo Fallback Mode ({result.model_used})
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onAnalyzeAnother}
          className="inline-flex items-center gap-2 rounded-xl bg-[#D4A437] px-4 py-2 text-sm font-bold text-[#081021] shadow transition hover:bg-[#E6B84D]"
        >
          <RotateCcw className="h-4 w-4" />
          Analyze Another Message
        </button>
      </div>

      {/* Fallback or Epistemic Disclaimer Banner */}
      <div
        className={`flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
          result.analysis_mode === 'demo_fallback'
            ? 'border-amber-300 bg-amber-50 text-amber-950'
            : 'border-white/15 bg-white/5 text-slate-200'
        }`}
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="font-semibold">{result.disclaimer}</p>
          {result.fallback_reason && (
            <p className="mt-1 opacity-85">Reason: {result.fallback_reason}</p>
          )}
        </div>
      </div>

      {/* Hero Score & Classification Card */}
      <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
        <div className="grid items-center gap-6 md:grid-cols-12">
          {/* Risk Score Gauge */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/80 p-6 md:col-span-4">
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 110 110">
                <circle
                  cx="55"
                  cy="55"
                  r={radius}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="10"
                />
                <circle
                  cx="55"
                  cy="55"
                  r={radius}
                  fill="none"
                  stroke={style.ringStroke}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-3xl font-extrabold text-[#0B172E]">
                  {result.risk_score}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  / 100
                </span>
              </div>
            </div>
            <span
              className={`mt-3 rounded-full border px-3.5 py-1 text-xs font-bold tracking-wider ${style.badge}`}
            >
              {style.label}
            </span>
          </div>

          {/* Summary & Scam Classification */}
          <div className="space-y-4 md:col-span-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Detected Threat Classification
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-[#0B172E]">
                {result.detected_scam_type}
              </h2>
            </div>

            <div className={`rounded-xl border p-4 text-sm leading-relaxed ${style.banner}`}>
              {result.short_summary}
            </div>

            {result.extracted_urls.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Links Found in Submission ({result.extracted_urls.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {result.extracted_urls.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => onInspectUrl(url)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#0B172E] transition hover:border-[#D4A437] hover:bg-amber-50"
                    >
                      <Link2 className="h-3.5 w-3.5 text-[#B88823]" />
                      <span className="max-w-[260px] truncate">{url}</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Highlighted Message & Phrase Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-xl lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display text-base font-bold text-[#0B172E]">
              Highlighted Suspicious Phrases
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Click any highlighted phrase
            </span>
          </div>
          <div className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800">
            {highlightSubmittedText(
              submittedContent,
              result.suspicious_phrases,
              setSelectedPhrase,
            )}
          </div>

          {selectedPhrase && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-rose-900">
                  “{selectedPhrase.phrase}”
                </span>
                <span className="rounded bg-rose-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-rose-800">
                  {selectedPhrase.category.replace('_', ' ')}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                {selectedPhrase.explanation}
              </p>
            </div>
          )}

          {result.suspicious_phrases.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {result.suspicious_phrases.map((sp, i) => (
                <button
                  key={`${sp.phrase}-${i}`}
                  type="button"
                  onClick={() => setSelectedPhrase(sp)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    selectedPhrase?.phrase === sp.phrase
                      ? 'border-[#0B172E] bg-[#0B172E] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {sp.phrase}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Psychological Manipulation Tactics */}
        <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-xl lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Brain className="h-5 w-5 text-[#B88823]" />
            <h3 className="font-display text-base font-bold text-[#0B172E]">
              Psychological Manipulation Tactics
            </h3>
          </div>

          {result.manipulation_tactics.length === 0 ? (
            <p className="mt-4 text-sm text-slate-600">
              No strong psychological coercion tactics were identified in this text.
            </p>
          ) : (
            <div className="mt-4 space-y-3.5">
              {result.manipulation_tactics.map((tactic, idx) => {
                const widthClass =
                  tactic.intensity === 'high'
                    ? 'w-full bg-rose-500'
                    : tactic.intensity === 'medium'
                      ? 'w-2/3 bg-amber-500'
                      : 'w-1/3 bg-sky-500';

                return (
                  <div
                    key={`${tactic.tactic}-${idx}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0B172E]">{tactic.tactic}</span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {tactic.intensity} intensity
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div className={`h-full rounded-full ${widthClass}`} />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">
                      {tactic.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Red Flags & Epistemic Separation */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Red Flags */}
        <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-xl lg:col-span-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShieldAlert className="h-5 w-5 text-rose-600" />
            <h3 className="font-display text-base font-bold text-[#0B172E]">
              Red Flags & Evidence Breakdown
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            {result.red_flags.map((rf, idx) => {
              const badgeColor =
                rf.severity === 'critical'
                  ? 'bg-rose-100 text-rose-800'
                  : rf.severity === 'high'
                    ? 'bg-orange-100 text-orange-800'
                    : rf.severity === 'medium'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-700';

              return (
                <div
                  key={`${rf.title}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0B172E]">{rf.title}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-700">
                        {rf.indicator_type === 'verified_fact'
                          ? 'Verified Boundary'
                          : 'Suspicious Indicator'}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${badgeColor}`}
                      >
                        {rf.severity}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    {rf.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Why This Is Suspicious: Indicators vs Verified Facts */}
        <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-xl lg:col-span-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <AlertOctagon className="h-5 w-5 text-[#B88823]" />
            <h3 className="font-display text-base font-bold text-[#0B172E]">
              Suspicious Indicators vs. Verified Facts
            </h3>
          </div>

          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Observed Suspicious Indicators
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800">
                {result.why_this_is_suspicious.suspicious_indicators.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-900">
                Verified Facts vs. Unverified Claims
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800">
                {result.why_this_is_suspicious.verified_facts_vs_claims.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
              <strong className="text-slate-800">Confidence Note:</strong>{' '}
              {result.why_this_is_suspicious.confidence_note}
            </p>
          </div>
        </div>
      </div>

      {/* Recommended Actions & Safe Reply */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-xl lg:col-span-7">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            <h3 className="font-display text-base font-bold text-[#0B172E]">
              Recommended Safety Actions
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            {result.recommended_actions.map((act, idx) => {
              const priorityPill =
                act.priority === 'immediate'
                  ? 'bg-rose-100 text-rose-800'
                  : act.priority === 'verify'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-sky-100 text-sky-800';

              return (
                <div
                  key={`${act.action}-${idx}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#0B172E]">{act.action}</p>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${priorityPill}`}
                      >
                        {act.priority}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">{act.details}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-[#0D1A33] p-6 text-white shadow-xl lg:col-span-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <MessageSquareOff className="h-5 w-5 text-[#E6B84D]" />
              <h3 className="font-display text-base font-bold">Safe Response Guidance</h3>
            </div>
            <span className="rounded-md bg-[#D4A437]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#E6B84D]">
              {result.safe_reply.recommended_stance.replace(/_/g, ' ')}
            </span>
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-100">
            {result.safe_reply.suggested_message}
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => void handleCopySafeReply()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              {copiedReply ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#E6B84D]" />
                  Copy Guidance
                </>
              )}
            </button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-300">
            {result.safe_reply.notes}
          </p>
        </div>
      </div>
    </section>
  );
}
