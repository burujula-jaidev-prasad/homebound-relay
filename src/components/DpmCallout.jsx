import { Presentation } from 'lucide-react';
import { DPM_STEP_NOTES } from '../data/simpleData';

export function DpmCallout({ visible, step }) {
  if (!visible) return null;
  const note = DPM_STEP_NOTES[step];
  if (!note) return null;

  return (
    <aside className="animate-step-in mt-6 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-zinc-100">
      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
        <Presentation className="h-4 w-4" />
        DPM Framework — Step {step}: {note.framework}
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
        {note.summary}
      </p>
    </aside>
  );
}
