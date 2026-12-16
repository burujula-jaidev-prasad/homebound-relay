import { ShieldCheck, Presentation, RotateCcw } from 'lucide-react';
import { KinshipEmblem } from './KinshipEmblem';

const STEPS = [
  { id: 1, label: '1. Enter & Enroll' },
  { id: 2, label: '2. Find People' },
  { id: 3, label: '3. Connect' },
  { id: 4, label: '4. Book & Ride' },
];

export function HeaderBar({
  currentStep,
  onSelectStep,
  dpmView,
  onToggleDpmView,
  onOpenPrivacy,
  onResetDemo,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0F]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top Row: Brand on Left, Safety & Privacy + DPM View on Right */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <button
            type="button"
            onClick={() => onSelectStep(1)}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <KinshipEmblem size={40} className="transition-transform duration-300 group-hover:scale-105" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-black tracking-tight text-white sm:text-lg">
                  HomeBound
                </span>
                <span className="rounded bg-[#E50914] px-1.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-white shadow-sm shadow-red-600/40">
                  Relay
                </span>
              </div>
              <span className="block text-[11px] font-medium text-zinc-400">
                Trusted Hometown &amp; Community Seat-Sharing
              </span>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Safety &amp; Privacy ✓
            </button>

            <button
              type="button"
              onClick={onToggleDpmView}
              aria-pressed={dpmView}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                dpmView
                  ? 'border-[#E50914] bg-[#E50914]/20 text-white'
                  : 'border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10'
              }`}
            >
              <Presentation className="h-3.5 w-3.5 text-amber-400" />
              <span>DPM View</span>
              <span
                className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition ${
                  dpmView ? 'justify-end bg-[#E50914]' : 'justify-start bg-zinc-700'
                }`}
              >
                <span className="h-3 w-3 rounded-full bg-white" />
              </span>
            </button>

            <button
              type="button"
              onClick={onResetDemo}
              title="Reset demo data"
              aria-label="Reset demo data"
              className="rounded-full border border-white/15 bg-white/5 p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 4-Step Sleek Navigation Strip */}
        <nav
          aria-label="4-Step Journey"
          className="grid grid-cols-2 gap-1.5 pb-3 sm:grid-cols-4 sm:gap-2"
        >
          {STEPS.map((step) => {
            const active = currentStep === step.id;
            const completed = currentStep > step.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectStep(step.id)}
                className={`relative shrink-0 overflow-hidden rounded-xl border px-3 py-2 text-center text-xs font-bold transition-all duration-200 sm:text-sm ${
                  active
                    ? 'border-[#E50914] bg-[#E50914] text-white shadow-lg shadow-red-600/25'
                    : completed
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                      : 'border-white/10 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
