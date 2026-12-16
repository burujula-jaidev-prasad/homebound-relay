import { createPortal } from 'react-dom';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { KinshipEmblem } from './KinshipEmblem';

const PRIVACY_POINTS = [
  'Verified via College/Work Email OTP, LinkedIn, or Invite Code (No Aadhaar or DigiLocker required).',
  'Phone numbers stay hidden inside the app.',
  'Safe Pay releases money only after reaching home.',
  'Trip location auto-deletes after 7 days (DPDP Act 2023).',
];

export function SafetyPrivacyModal({ open, onClose }) {
  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="safety-privacy-title"
    >
      <div className="animate-step-in w-full rounded-t-3xl border border-white/15 bg-[#14141E] p-5 text-white shadow-2xl sm:max-w-md sm:rounded-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <KinshipEmblem size={34} />
            <div>
              <h2
                id="safety-privacy-title"
                className="text-base font-extrabold text-white sm:text-lg"
              >
                Safety &amp; Privacy ✓
              </h2>
              <p className="text-xs text-zinc-400">
                Simple, comfortable rules built for students &amp; families
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Safety and Privacy modal"
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="mt-4 space-y-3">
          {PRIVACY_POINTS.map((point, index) => (
            <li
              key={point}
              className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0A0A0F] p-3 text-sm text-zinc-200"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                <strong className="text-white">{index + 1}.</strong> {point}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Own People Only
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#E50914] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-600"
          >
            Got It
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
