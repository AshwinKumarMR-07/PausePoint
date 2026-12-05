import { Menu, ShieldAlert, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import type { HealthStatus } from '../types/scam';

export type ActiveTab = 'landing' | 'analyzer' | 'url-checker' | 'awareness';

interface NavbarProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
  health: HealthStatus | null;
}

const NAV_ITEMS: Array<{ id: ActiveTab; label: string }> = [
  { id: 'landing', label: 'Overview' },
  { id: 'analyzer', label: 'Scam Analyzer' },
  { id: 'url-checker', label: 'URL Checker' },
  { id: 'awareness', label: 'Awareness Center' },
];

export function Navbar({ activeTab, onNavigate, health }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (tab: ActiveTab) => {
    onNavigate(tab);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#081021]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('landing')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A437]/40 bg-gradient-to-br from-[#132547] to-[#0B172E] shadow-lg shadow-black/30">
            <ShieldAlert className="h-5 w-5 text-[#E6B84D] transition-transform duration-200 group-hover:scale-105" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                PausePoint
              </span>
              <span className="hidden rounded border border-[#D4A437]/30 bg-[#D4A437]/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E6B84D] sm:inline-block">
                Fraud Shield
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-slate-400">
              Stop. Think. Verify.
            </p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white/10 text-[#E6B84D]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Status + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {health && (
            <div
              title={
                health.geminiConfigured
                  ? `Connected to ${health.model} via backend`
                  : 'Server AI key not configured — deterministic local demo fallback active'
              }
              className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                health.geminiConfigured
                  ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                  : 'border-amber-400/30 bg-amber-500/10 text-amber-200'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  health.geminiConfigured ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              {health.geminiConfigured ? 'Gemini AI Ready' : 'Demo Fallback Mode'}
            </div>
          )}

          <button
            type="button"
            onClick={() => handleSelect('analyzer')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D4A437] px-4 py-2 text-sm font-semibold text-[#081021] shadow-sm transition hover:bg-[#E6B84D] focus:outline-none focus:ring-2 focus:ring-[#E6B84D]/50"
          >
            <ShieldCheck className="h-4 w-4" />
            Analyze Message
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-200 hover:bg-white/10 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A1428] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-white/10 text-[#E6B84D]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('analyzer')}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4A437] px-4 py-2.5 text-sm font-semibold text-[#081021]"
            >
              <ShieldCheck className="h-4 w-4" />
              Analyze a Suspicious Message
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
