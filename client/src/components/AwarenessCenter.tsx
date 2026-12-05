import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { AWARENESS_CARDS } from '../data/awareness';
import { SAMPLE_SCENARIOS, type SampleScenario } from '../data/samples';

interface AwarenessCenterProps {
  onTestSample: (sample: SampleScenario) => void;
}

export function AwarenessCenter({ onTestSample }: AwarenessCenterProps) {
  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A437]/40 bg-[#D4A437]/10 px-3 py-1 text-xs font-semibold text-[#E6B84D]">
            <BookOpen className="h-3.5 w-3.5" />
            Citizen Defense Playbooks
          </div>
          <h1 className="font-display mt-2 text-3xl font-bold text-white">
            Scam Awareness Center
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-300">
            Learn how India’s most common AI-assisted and social-engineering scams hook victims in
            the first few minutes—and how to break the pattern safely.
          </p>
        </div>

        <div className="rounded-xl border border-[#D4A437]/30 bg-[#D4A437]/10 px-4 py-3 text-xs text-slate-200">
          <div className="flex items-center gap-2 font-bold text-[#E6B84D]">
            <PhoneCall className="h-4 w-4" />
            National Cyber Crime Helpline: 1930
          </div>
          <p className="mt-0.5 text-slate-300">
            Report financial fraud immediately at{' '}
            <span className="font-mono text-white">cybercrime.gov.in</span> &amp;{' '}
            <span className="font-mono text-white">sancharsaathi.gov.in</span>
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {AWARENESS_CARDS.map((card) => {
          const matchingSample = SAMPLE_SCENARIOS.find((s) => s.id === card.sampleId);
          return (
            <article
              key={card.id}
              className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#0B172E]">{card.title}</h2>
                  <span className="shrink-0 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    {card.threatBadge}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-slate-600">{card.hookSummary}</p>

                <div>
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Common Red Flags
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {card.redFlags.map((flag, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Practical Prevention
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    {card.preventionTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {matchingSample && (
                <button
                  type="button"
                  onClick={() => onTestSample(matchingSample)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B172E] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#132547]"
                >
                  Test Live Sample in Analyzer
                  <ArrowRight className="h-3.5 w-3.5 text-[#E6B84D]" />
                </button>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
