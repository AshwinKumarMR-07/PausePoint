import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  Link2,
  Lock,
  PauseCircle,
  PhoneOff,
  SearchCheck,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { SAMPLE_SCENARIOS, type SampleScenario } from '../data/samples';
import type { ActiveTab } from './Navbar';

interface LandingPageProps {
  onStartAnalyzer: () => void;
  onRunSample: (sample: SampleScenario) => void;
  onNavigate: (tab: ActiveTab) => void;
}

const PROTECTION_STEPS = [
  {
    step: '01',
    keyword: 'STOP',
    title: 'Intercept the Panic Hook',
    icon: PauseCircle,
    description:
      'Scammers rely on urgency, fake arrest threats, or artificial deadlines to stop you from thinking. Paste the SMS, WhatsApp text, email, or call transcript into PausePoint before acting.',
  },
  {
    step: '02',
    keyword: 'THINK',
    title: 'Expose Psychological Manipulation',
    icon: Brain,
    description:
      'Gemini AI inspects the submission as untrusted data—identifying coercive isolation, fake CBI/bank authority, OTP/APK traps, and the exact phrases engineered to hijack judgment.',
  },
  {
    step: '03',
    keyword: 'VERIFY',
    title: 'Act Safely With Clear Evidence',
    icon: SearchCheck,
    description:
      'Receive a calibrated risk score, suspicious-vs-verified breakdown, safe reply options, and official India verification/reporting paths (1930 & cybercrime.gov.in).',
  },
];

const THREAT_VECTORS = [
  'Digital Arrest Video Calls',
  'Fake RBI / CBI / TRAI Threats',
  'Bank KYC & PAN Suspension SMS',
  'FedEx / India Post .APK Traps',
  'Telegram Paid-Task Job Scams',
  'AI Cloned-Voice Family Emergencies',
];

export function LandingPage({ onStartAnalyzer, onRunSample, onNavigate }: LandingPageProps) {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A437]/40 bg-[#D4A437]/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#E6B84D]">
                <Sparkles className="h-3.5 w-3.5" />
                PromptWars × Quad Bengaluru · Fraud Shield
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                Stop AI-Powered Scams{' '}
                <span className="bg-gradient-to-r from-[#E6B84D] via-[#F7D782] to-[#D4A437] bg-clip-text text-transparent">
                  Before the Hook Lands.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Across India, attackers combine WhatsApp spoofing, fake digital arrest warrants,
                KYC freeze alerts, and cloned voices to force split-second decisions.{' '}
                <strong className="font-semibold text-white">PausePoint</strong> gives you a calm
                10-second verification layer to detect manipulation before money or OTPs are lost.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={onStartAnalyzer}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#D4A437] px-6 py-3.5 text-sm font-bold text-[#081021] shadow-lg shadow-[#D4A437]/20 transition hover:bg-[#E6B84D] focus:outline-none focus:ring-2 focus:ring-[#E6B84D]"
                >
                  Analyze a Suspicious Message
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('url-checker')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Link2 className="h-4 w-4 text-[#E6B84D]" />
                  Inspect a Suspicious Link
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-[#E6B84D]" />
                  Zero Message Storage
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  Server-Side Gemini AI + Local Fallback
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PhoneOff className="h-3.5 w-3.5 text-sky-400" />
                  SMS, WhatsApp, Email & Call Transcripts
                </span>
              </div>
            </div>

            {/* Right Hero Card — Live Interception Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-2xl shadow-black/50">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B172E] text-[#E6B84D]">
                      <ShieldAlert className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Hook-Stage Triage
                      </p>
                      <p className="font-display text-sm font-bold text-[#0B172E]">
                        Instant Sample Scenarios
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                    1-Click Test
                  </span>
                </div>

                <p className="mt-3.5 text-xs leading-relaxed text-slate-600">
                  Click any realistic Indian scam scenario below to launch the live analyzer and
                  inspect phrase highlights, manipulation tactics, and safe actions.
                </p>

                <div className="mt-4 space-y-2.5">
                  {SAMPLE_SCENARIOS.slice(0, 4).map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => onRunSample(sample)}
                      className="group flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left transition hover:border-[#D4A437] hover:bg-amber-50/40"
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-semibold text-[#0B172E]">
                            {sample.label}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">
                          {sample.shortTag} · {sample.senderInfo}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#B88823]" />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('awareness')}
                  className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Explore All 6 Scam Playbooks in Awareness Center
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution Band */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white p-6 shadow-xl sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B88823]">
                The Problem & Our Approach
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B172E] sm:text-3xl">
                Why Victims Lose Money Before They Realize It’s a Scam
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Modern fraud in India rarely breaks encryption—it breaks human composure. Attackers
                weaponize authoritative titles (CBI, RBI, TRAI), time pressure, and AI-cloned
                voices to force compliance in the first 3 minutes of contact.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-5">
                <div className="flex items-center gap-2 text-rose-800">
                  <AlertTriangle className="h-4 w-4" />
                  <h3 className="font-display text-sm font-bold">The Hook Stage Trap</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Once a victim clicks an .apk link, shares an OTP, or enters a Skype "digital
                  arrest" call alone, financial loss happens rapidly. Existing reporting portals help
                  mostly <em>after</em> loss occurs.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-5">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  <h3 className="font-display text-sm font-bold">PausePoint Intervention</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  PausePoint acts at the moment of doubt—breaking down hidden psychological
                  tactics, separating unverified claims from facts, and giving calm, verifiable next
                  steps without storing personal messages.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Active Threat Coverage Across India
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {THREAT_VECTORS.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Protection Works (Stop. Think. Verify.) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#E6B84D]">
              How PausePoint Works
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Three Steps: Stop. Think. Verify.
            </h2>
          </div>
          <button
            type="button"
            onClick={onStartAnalyzer}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E6B84D] hover:underline"
          >
            Launch Scam Analyzer Workspace
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PROTECTION_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#0D1A33]/90 p-6 transition hover:border-[#D4A437]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#D4A437]/15 px-3 py-1 text-xs font-bold tracking-widest text-[#E6B84D]">
                    {item.step} · {item.keyword}
                  </span>
                  <Icon className="h-5 w-5 text-[#E6B84D]" />
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
