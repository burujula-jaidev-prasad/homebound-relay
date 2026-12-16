import { useState } from 'react';
import {
  Radar,
  GraduationCap,
  HeartHandshake,
  Users,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { KinshipEmblem } from './KinshipEmblem';

const SCANNER_SPOTS = [
  {
    id: 'spot-kochi',
    rideId: 'ride-kochi',
    shortLabel: 'Kochi • Arjun',
    circleTag: 'Trusted Circle',
    badge: 'Verified Member • Profile Checked ✓',
    route: 'Bengaluru → Kochi',
    fairShare: 1150,
    x: '22%',
    y: '24%',
    tone: 'emerald',
    icon: GraduationCap,
  },
  {
    id: 'spot-thrissur',
    rideId: 'ride-thrissur',
    shortLabel: 'Thrissur • Family',
    circleTag: 'Same Hometown / Family',
    badge: 'Thrissur Family Car Travelling',
    route: 'Bengaluru → Thrissur',
    fairShare: 1080,
    x: '76%',
    y: '24%',
    tone: 'amber',
    icon: HeartHandshake,
  },
  {
    id: 'spot-madurai',
    rideId: 'ride-madurai',
    shortLabel: 'Madurai • Karthik',
    circleTag: 'Trusted Circle',
    badge: '3 Mutual Contacts • Verified Host',
    route: 'Bengaluru → Madurai',
    fairShare: 1050,
    x: '78%',
    y: '72%',
    tone: 'emerald',
    icon: GraduationCap,
  },
  {
    id: 'spot-cab',
    rideId: 'ride-cab-split',
    shortLabel: 'Cab Split (3/4)',
    circleTag: 'Trusted Circle',
    badge: '3/4 Verified Riders Joined • 1 Seat Left',
    route: 'Bengaluru → Kochi / Thrissur / Madurai',
    fairShare: 1280,
    x: '22%',
    y: '74%',
    tone: 'crimson',
    icon: Users,
  },
  {
    id: 'spot-hyd',
    rideId: 'ride-sneha-hyd',
    shortLabel: 'Hyd • Sneha Family',
    circleTag: 'Same Hometown / Family',
    badge: 'Family Travelling Together',
    route: 'Bengaluru → Hyderabad',
    fairShare: 1220,
    x: '50%',
    y: '14%',
    tone: 'amber',
    icon: HeartHandshake,
  },
  {
    id: 'spot-meera',
    rideId: 'ride-meera-kochi',
    shortLabel: 'Kochi • Meera',
    circleTag: 'Trusted Circle',
    badge: 'Women & Family Car • 4 Mutuals',
    route: 'Bengaluru → Kochi',
    fairShare: 1120,
    x: '50%',
    y: '86%',
    tone: 'emerald',
    icon: GraduationCap,
  },
];

export function KinshipScanner({
  rides,
  selectedTrustFilter,
  onFilterByCircle,
  onSelectRide,
}) {
  const [selectedSpotId, setSelectedSpotId] = useState(SCANNER_SPOTS[0].id);
  const [rescanning, setRescanning] = useState(false);

  const activeSpot =
    SCANNER_SPOTS.find((s) => s.id === selectedSpotId) || SCANNER_SPOTS[0];
  const matchedRide =
    rides.find((r) => r.id === activeSpot.rideId) || rides[0] || null;

  const handleRescan = () => {
    setRescanning(true);
    setTimeout(() => setRescanning(false), 900);
  };

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#161622] via-[#12121A] to-[#0A0A0F] p-4 shadow-2xl sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-60 w-60 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-60 w-60 rounded-full bg-[#E50914]/15 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left: Scanner Info + Spotlighted Ride Card */}
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Own-People Scanner • {rides.length} Rides Active
            </span>

            <button
              type="button"
              onClick={handleRescan}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-zinc-200 transition hover:bg-white/15"
            >
              <Radar className={`h-3.5 w-3.5 text-amber-400 ${rescanning ? 'animate-spin' : ''}`} />
              {rescanning ? 'Scanning Nearby Riders...' : 'Rescan Nearby'}
            </button>
          </div>

          <div>
            <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
              Tap Any Glowing Dot to Preview Your Match
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Every dot on the scanner is a verified <strong className="text-emerald-300">Trusted Member</strong>,{' '}
              <strong className="text-amber-300">Hometown Family</strong>, or{' '}
              <strong className="text-white">Shared Cab Split</strong> heading home.
            </p>
          </div>

          {/* Spotlight Card for Active Scanner Dot */}
          <div className="rounded-2xl border border-white/15 bg-[#0A0A0F]/90 p-4 shadow-lg">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-[#E50914] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                    <Sparkles className="h-3 w-3" />
                    Scanner Match
                  </span>
                  <span className="text-xs font-bold text-emerald-300">
                    {activeSpot.badge}
                  </span>
                </div>
                <p className="text-base font-black text-white">
                  {activeSpot.route}
                </p>
                <p className="text-xs text-zinc-400">
                  Fair Fuel Share:{' '}
                  <strong className="text-white">
                    ₹{activeSpot.fairShare.toLocaleString('en-IN')}/seat
                  </strong>{' '}
                  • Circle: {activeSpot.circleTag}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onFilterByCircle(
                      selectedTrustFilter === activeSpot.circleTag
                        ? 'All Verified'
                        : activeSpot.circleTag,
                    )
                  }
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-zinc-200 transition hover:bg-white/15"
                >
                  {selectedTrustFilter === activeSpot.circleTag
                    ? 'Show All'
                    : `Filter ${activeSpot.circleTag.split('/')[0].trim()}`}
                </button>

                {matchedRide && (
                  <button
                    type="button"
                    onClick={() => onSelectRide(matchedRide)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-black text-zinc-950 transition hover:bg-[#E50914] hover:text-white"
                  >
                    Connect
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Concentric Radar / Scanner Graphic */}
        <div className="flex justify-center lg:col-span-5">
          <div
            className={`relative h-64 w-64 shrink-0 rounded-full border bg-[#07070C] shadow-inner transition sm:h-72 sm:w-72 ${
              rescanning
                ? 'border-emerald-400/70 shadow-emerald-500/20'
                : 'border-emerald-400/25'
            }`}
          >
            <div className="absolute inset-5 rounded-full border border-emerald-400/15" />
            <div className="absolute inset-12 rounded-full border border-amber-400/20" />
            <div className="absolute inset-20 rounded-full border border-white/10" />

            <div className="absolute inset-x-0 top-1/2 h-px bg-white/5" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-white/5" />

            <div
              aria-hidden="true"
              className="animate-radar-sweep pointer-events-none absolute inset-0 rounded-full"
              style={{
                animationDuration: rescanning ? '1.1s' : '4.8s',
                background:
                  'conic-gradient(from 0deg, rgba(16, 185, 129, 0.28) 0deg, rgba(229, 9, 20, 0.12) 38deg, transparent 72deg)',
              }}
            />

            <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="rounded-full bg-[#0A0A0F] p-1 ring-2 ring-emerald-400/50 shadow-lg shadow-emerald-500/20">
                <KinshipEmblem size={34} />
              </div>
              <span className="mt-1 block rounded-full bg-zinc-900 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-zinc-200 ring-1 ring-white/10">
                You
              </span>
            </div>

            {SCANNER_SPOTS.map((spot) => {
              const Icon = spot.icon;
              const isSelected = selectedSpotId === spot.id;
              const pingClass =
                spot.tone === 'amber'
                  ? 'bg-amber-400/45'
                  : spot.tone === 'crimson'
                    ? 'bg-[#E50914]/50'
                    : 'bg-emerald-400/45';
              const activeClass =
                spot.tone === 'amber'
                  ? 'border-amber-300 bg-amber-400 text-zinc-950 shadow-lg shadow-amber-500/40'
                  : spot.tone === 'crimson'
                    ? 'border-red-300 bg-[#E50914] text-white shadow-lg shadow-red-600/40'
                    : 'border-emerald-300 bg-emerald-400 text-zinc-950 shadow-lg shadow-emerald-500/40';
              const idleClass =
                spot.tone === 'amber'
                  ? 'border-amber-400/60 bg-zinc-900 text-amber-300'
                  : spot.tone === 'crimson'
                    ? 'border-red-400/60 bg-zinc-900 text-red-300'
                    : 'border-emerald-400/60 bg-zinc-900 text-emerald-300';

              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedSpotId(spot.id)}
                  style={{ left: spot.x, top: spot.y }}
                  aria-label={`${spot.shortLabel}: ${spot.route}`}
                  className="group absolute z-30 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                >
                  <span
                    className={`absolute -inset-2 rounded-full animate-ping ${pingClass}`}
                  />
                  <span
                    className={`relative flex h-7 w-7 items-center justify-center rounded-full border transition-transform group-hover:scale-110 ${
                      isSelected ? `scale-110 ${activeClass}` : idleClass
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="pointer-events-none mt-1 block whitespace-nowrap rounded-md bg-zinc-950/90 px-1.5 py-0.5 text-[9px] font-bold text-zinc-200 ring-1 ring-white/10">
                    {spot.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
