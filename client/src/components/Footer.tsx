import { PhoneCall, Shield } from 'lucide-react';
import type { ActiveTab } from './Navbar';

interface FooterProps {
  onNavigate: (tab: ActiveTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#060D1B] py-10 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-white">
            <Shield className="h-4 w-4 text-[#E6B84D]" />
            <span className="font-display text-sm font-bold">PausePoint</span>
            <span className="text-xs text-slate-500">· Stop. Think. Verify.</span>
          </div>
          <p className="text-xs text-slate-400">
            Built for PromptWars × Quad Bengaluru (Fraud Shield). Submissions are analyzed in memory
            and never stored.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('analyzer')}
            className="hover:text-[#E6B84D]"
          >
            Scam Analyzer
          </button>
          <button
            type="button"
            onClick={() => onNavigate('url-checker')}
            className="hover:text-[#E6B84D]"
          >
            URL Checker
          </button>
          <button
            type="button"
            onClick={() => onNavigate('awareness')}
            className="hover:text-[#E6B84D]"
          >
            Awareness Center
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-medium text-slate-200">
            <PhoneCall className="h-3.5 w-3.5 text-[#E6B84D]" />
            India Cyber Helpline: <strong className="text-white">1930</strong> · cybercrime.gov.in
          </span>
        </div>
      </div>
    </footer>
  );
}
