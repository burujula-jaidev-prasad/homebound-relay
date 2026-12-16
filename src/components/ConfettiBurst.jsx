import { createPortal } from 'react-dom';

const CONFETTI_PIECES = [
  { left: '12%', tx: '-40px', rot: '220deg', color: '#E50914', delay: '0ms' },
  { left: '22%', tx: '30px', rot: '-190deg', color: '#F59E0B', delay: '60ms' },
  { left: '32%', tx: '-25px', rot: '310deg', color: '#10B981', delay: '120ms' },
  { left: '44%', tx: '45px', rot: '-260deg', color: '#38BDF8', delay: '40ms' },
  { left: '52%', tx: '-35px', rot: '200deg', color: '#F59E0B', delay: '90ms' },
  { left: '64%', tx: '28px', rot: '-300deg', color: '#E50914', delay: '20ms' },
  { left: '74%', tx: '-48px', rot: '260deg', color: '#10B981', delay: '110ms' },
  { left: '84%', tx: '32px', rot: '-210deg', color: '#F472B6', delay: '70ms' },
];

export function ConfettiBurst({ active }) {
  if (!active) return null;

  return createPortal(
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-16 z-[120] h-56 overflow-hidden"
    >
      {CONFETTI_PIECES.map((p, idx) => (
        <span
          key={idx}
          className="animate-confetti absolute top-0 h-3 w-2 rounded-xs shadow-sm"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
            '--tx': p.tx,
            '--rot': p.rot,
          }}
        />
      ))}
    </div>,
    document.body,
  );
}
