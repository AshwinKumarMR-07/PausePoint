import {
  AlertTriangle,
  Loader2,
  Mail,
  MessageSquare,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { type FormEvent } from 'react';
import { SAMPLE_SCENARIOS, type SampleScenario } from '../data/samples';
import type { CategoryHint, ChannelType } from '../types/scam';

interface ScamAnalyzerProps {
  content: string;
  channel: ChannelType;
  categoryHint: CategoryHint;
  senderInfo: string;
  loading: boolean;
  error: string | null;
  onChangeContent: (val: string) => void;
  onChangeChannel: (val: ChannelType) => void;
  onChangeCategory: (val: CategoryHint) => void;
  onChangeSenderInfo: (val: string) => void;
  onSubmit: () => void;
  onSelectSample: (sample: SampleScenario) => void;
  onClear: () => void;
}

const CHANNEL_OPTIONS: Array<{
  id: ChannelType;
  label: string;
  hint: string;
  icon: typeof MessageSquare;
}> = [
  {
    id: 'sms_whatsapp',
    label: 'SMS / WhatsApp',
    hint: 'Texts, forward chains, unknown alerts',
    icon: MessageSquare,
  },
  {
    id: 'email',
    label: 'Email Content',
    hint: 'Phishing, job offers, investment pitches',
    icon: Mail,
  },
  {
    id: 'call_transcript',
    label: 'Call Transcript',
    hint: 'Digital arrest, courier, voice impersonation',
    icon: PhoneCall,
  },
];

const CATEGORY_OPTIONS: Array<{ value: CategoryHint; label: string }> = [
  { value: 'auto', label: 'Auto-Detect Scam Category' },
  { value: 'digital_arrest', label: 'Digital Arrest / Police / CBI Threat' },
  { value: 'bank_kyc', label: 'Bank / KYC / PAN / Utility Suspension' },
  { value: 'courier_customs', label: 'Courier / Customs / APK Delivery' },
  { value: 'fake_job', label: 'Fake Job / Telegram Paid Task' },
  { value: 'investment_crypto', label: 'VIP Stock / IPO / Crypto Investment' },
  { value: 'impersonation_relative', label: 'Cloned Voice / Relative or Boss Emergency' },
  { value: 'other', label: 'Other Suspicious Message' },
];

export function ScamAnalyzer({
  content,
  channel,
  categoryHint,
  senderInfo,
  loading,
  error,
  onChangeContent,
  onChangeChannel,
  onChangeCategory,
  onChangeSenderInfo,
  onSubmit,
  onSelectSample,
  onClear,
}: ScamAnalyzerProps) {
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const badgeDotColor: Record<SampleScenario['badgeColor'], string> = {
    critical: 'bg-rose-500',
    high: 'bg-amber-500',
    medium: 'bg-sky-500',
    low: 'bg-emerald-500',
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A437]/40 bg-[#D4A437]/10 px-3 py-1 text-xs font-semibold text-[#E6B84D]">
            <ShieldAlert className="h-3.5 w-3.5" />
            AI Hook-Stage Interception Workspace
          </div>
          <h1 className="font-display mt-2 text-3xl font-bold text-white">
            Analyze a Suspicious Message
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Paste an SMS, WhatsApp chat, email, or call transcript. Submitted text is treated
            strictly as untrusted data and is never saved.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Input Card */}
        <form
          onSubmit={handleFormSubmit}
          className="space-y-6 rounded-2xl border border-white/15 bg-white p-6 text-slate-900 shadow-2xl sm:p-8 lg:col-span-8"
        >
          {/* Channel Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              1. Select Communication Channel
            </label>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
              {CHANNEL_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = channel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeChannel(opt.id)}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-[#0B172E] bg-[#0B172E] text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-slate-100/70'
                    }`}
                  >
                    <Icon
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        active ? 'text-[#E6B84D]' : 'text-slate-500'
                      }`}
                    />
                    <div>
                      <p className="text-sm font-semibold">{opt.label}</p>
                      <p
                        className={`mt-0.5 text-[11px] ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {opt.hint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category + Optional Sender */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="category-select"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                2. Suspected Scam Category
              </label>
              <select
                id="category-select"
                value={categoryHint}
                onChange={(e) => onChangeCategory(e.target.value as CategoryHint)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#D4A437] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A437]/30"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sender-input"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Sender / Caller ID (Optional)
              </label>
              <input
                id="sender-input"
                type="text"
                maxLength={200}
                value={senderInfo}
                onChange={(e) => onChangeSenderInfo(e.target.value)}
                placeholder="e.g., +91-98201-XXXXX or VM-SBIKYC"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D4A437] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A437]/30"
              />
            </div>
          </div>

          {/* Message Content */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="message-textarea"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                3. Paste Suspicious Content
              </label>
              <span className="font-mono text-xs text-slate-400">
                {content.length} / 8000 chars
              </span>
            </div>
            <textarea
              id="message-textarea"
              rows={7}
              maxLength={8000}
              value={content}
              onChange={(e) => onChangeContent(e.target.value)}
              placeholder="Paste the exact SMS, WhatsApp message, email body, or notes/transcript of what the caller said..."
              className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#D4A437] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4A437]/30"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClear}
              disabled={loading || (!content && !senderInfo)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Form
            </button>

            <button
              type="submit"
              disabled={loading || content.trim().length < 10}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4A437] px-6 py-3 text-sm font-bold text-[#081021] shadow-md shadow-[#D4A437]/20 transition hover:bg-[#E6B84D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Running Scam Analysis…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Run PausePoint Analysis
                </>
              )}
            </button>
          </div>
        </form>

        {/* Sample Scenarios Sidebar */}
        <aside className="rounded-2xl border border-white/10 bg-[#0D1A33]/95 p-5 text-white shadow-xl lg:col-span-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Instant Test Scenarios
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Click any scenario to load and analyze immediately
              </p>
            </div>
            <span className="rounded-md bg-[#D4A437]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#E6B84D]">
              {SAMPLE_SCENARIOS.length} Demos
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {SAMPLE_SCENARIOS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                disabled={loading}
                onClick={() => onSelectSample(sample)}
                className="group w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-left transition hover:border-[#D4A437]/50 hover:bg-white/10 disabled:opacity-50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#E6B84D]">
                    <span className={`h-2 w-2 rounded-full ${badgeDotColor[sample.badgeColor]}`} />
                    {sample.label}
                  </span>
                  <span className="shrink-0 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-slate-300">
                    {sample.shortTag}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {sample.content}
                </p>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
