import { useState } from 'react';
import {
  ShieldCheck,
  KeyRound,
  MapPin,
  Share2,
  Check,
  Copy,
  Lock,
  ArrowRight,
  RotateCcw,
  Car,
} from 'lucide-react';
import { DpmCallout } from './DpmCallout';

const DEFAULT_STOPS = ['Start', 'Midway Stop', 'Near Home', 'Reached Home'];

export function Step4BookRide({
  ride,
  profile,
  pickupDrop,
  stopIndex,
  onSimulateNextStop,
  onResetStops,
  onGoToFind,
  dpmView,
}) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [sharedWhatsapp, setSharedWhatsapp] = useState(false);

  if (!ride) {
    return (
      <div className="animate-step-in rounded-3xl border border-white/10 bg-[#14141E] p-8 text-center">
        <p className="text-base font-bold text-white">No active booking yet</p>
        <p className="mt-1 text-sm text-zinc-400">
          Choose a verified ride in Step 2 to view Safe Pay and your 4-digit Start Code.
        </p>
        <button
          type="button"
          onClick={onGoToFind}
          className="mt-4 rounded-xl bg-[#E50914] px-5 py-2.5 text-sm font-bold text-white hover:bg-red-600"
        >
          Find a Seat
        </button>
        <DpmCallout visible={dpmView} step={4} />
      </div>
    );
  }

  const startCode = '4829';
  const stops =
    ride.routeStops && ride.routeStops.length === 4
      ? ride.routeStops
      : DEFAULT_STOPS;
  const reachedHome = stopIndex >= stops.length - 1;
  const progressPct = Math.round((stopIndex / (stops.length - 1)) * 100);

  const whatsappText = `HomeBound Relay — Live Family Trip Share
Passenger: ${profile.name} (${profile.college})
Car Owner (Batchmate / Alumni): ${ride.hostName} (${ride.hostBadge})
Car Number: ${ride.carModel} • ${ride.carPlate}
Route: ${ride.origin} → ${ride.destination}
Pickup & Drop: ${pickupDrop}
Current Stop: ${stops[stopIndex]} (${progressPct}% complete)
Safe Pay Status: ${
    reachedHome
      ? `₹${ride.fairShare.toLocaleString('en-IN')} sent to Trip Host ✓ (Reached Home)`
      : `₹${ride.fairShare.toLocaleString('en-IN')} protected until reaching home`
  }.`;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(startCode).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const handleShareWhatsapp = () => {
    navigator.clipboard?.writeText(whatsappText).catch(() => {});
    setSharedWhatsapp(true);
    setTimeout(() => setSharedWhatsapp(false), 2500);
  };

  return (
    <div className="animate-step-in space-y-5">
      {/* Booking Summary & Safe Pay Badge */}
      <section className="rounded-3xl border border-white/10 bg-[#14141E]/95 p-5 shadow-2xl sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                reachedHome
                  ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                  : 'border-amber-400/40 bg-amber-500/15 text-amber-200'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              {reachedHome
                ? `Safe Pay Completed ✓ • ₹${ride.fairShare.toLocaleString('en-IN')} sent to Trip Host`
                : `Safe Pay • Your ₹${ride.fairShare.toLocaleString('en-IN')} stays safe and goes to the Trip Host only after you reach home`}
            </span>
            <h2 className="text-xl font-black text-white sm:text-2xl">
              {ride.origin} → {ride.destination}
            </h2>
            <p className="text-xs text-zinc-300 sm:text-sm">
              Car Owner (Batchmate / Alumni): <strong className="text-white">{ride.hostName}</strong> • {ride.carModel} ({ride.carPlate})
            </p>
            <p className="flex items-center gap-1 text-xs font-semibold text-sky-400">
              <MapPin className="h-3.5 w-3.5" />
              Pickup &amp; Drop: {pickupDrop}
            </p>
          </div>

          {/* Big 4-Digit Start Code */}
          <div className="w-full rounded-2xl border border-[#E50914]/40 bg-[#0A0A0F] p-4 text-center sm:w-auto sm:min-w-[210px]">
            <p className="flex items-center justify-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <KeyRound className="h-3.5 w-3.5" />
              4-Digit Start Code
            </p>
            <div className="mt-1.5 flex items-center justify-center gap-2">
              <span className="font-mono text-3xl font-black tracking-[0.28em] text-white">
                {startCode}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                aria-label="Copy start code"
                className="rounded-lg border border-white/15 bg-white/10 p-1.5 text-zinc-300 hover:text-white"
              >
                {copiedCode ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="mt-1 text-[11px] text-zinc-400">
              Share this code when you get in the car
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 4-Stop Animated Highway Progress Bar */}
      <section className="rounded-3xl border border-white/10 bg-[#14141E]/95 p-5 shadow-2xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-base font-extrabold text-white">
              <Car className="h-4 w-4 text-emerald-400" />
              Live 4-Stop Highway Progress
            </h3>
            <p className="text-xs text-zinc-400">
              Tap &quot;Simulate Next Stop&quot; to watch the car move home live
            </p>
          </div>

          <div className="flex items-center gap-2">
            {reachedHome ? (
              <button
                type="button"
                onClick={onResetStops}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Route Demo
              </button>
            ) : (
              <button
                type="button"
                onClick={onSimulateNextStop}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#E50914] px-4 py-2 text-xs font-black text-white shadow-md shadow-red-600/30 transition hover:bg-red-600 sm:text-sm"
              >
                Simulate Next Stop
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Scenic Night Highway Road Track with Moving Car & Headlights */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-b from-[#070712] via-[#0B0D18] to-[#111118] px-4 pb-5 pt-7">
          {/* Twinkling Night Sky */}
          <div className="relative mb-5 h-6">
            <span className="animate-twinkle absolute left-[12%] top-0 h-1 w-1 rounded-full bg-white" />
            <span className="animate-twinkle absolute left-[34%] top-3 h-1.5 w-1.5 rounded-full bg-amber-200" style={{ animationDelay: '0.6s' }} />
            <span className="animate-twinkle absolute left-[58%] top-1 h-1 w-1 rounded-full bg-emerald-200" style={{ animationDelay: '1.1s' }} />
            <span className="animate-twinkle absolute left-[70%] top-2 h-1.5 w-1.5 rounded-full bg-white" style={{ animationDelay: '0.3s' }} />
            {reachedHome && (
              <span className="animate-step-in relative z-10 float-right rounded-full border border-emerald-400/50 bg-[#0B0D18]/95 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-300">
                🏡 Home Sweet Home!
              </span>
            )}
          </div>

          <div className="relative h-4 w-full rounded-full border border-white/10 bg-[#0A0A0F]">
            <div className="road-dashes absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 opacity-55" />
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E50914] via-amber-400 to-emerald-400 transition-all duration-500 ease-out"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />

            {/* Moving Car Indicator + Headlight Cone */}
            <div
              className="absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
              style={{ left: `${Math.min(96, Math.max(5, progressPct))}%` }}
            >
              {!reachedHome && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-7 top-1/2 h-5 w-12 -translate-y-1/2 rounded-r-full bg-gradient-to-r from-amber-300/45 to-transparent blur-[2px]"
                />
              )}
              <span className="absolute -inset-2 rounded-full bg-emerald-400/35 animate-ping" />
              <div className="animate-car-bounce relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-zinc-950 shadow-lg">
                <Car className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {stops.map((stopLabel, idx) => {
              const done = idx < stopIndex || (reachedHome && idx === stopIndex);
              const current = idx === stopIndex && !reachedHome;
              return (
                <div
                  key={stopLabel}
                  className={`rounded-2xl border p-3 text-left transition ${
                    current
                      ? 'border-amber-400/60 bg-amber-500/15'
                      : done
                        ? 'border-emerald-500/40 bg-emerald-500/15'
                        : 'border-white/10 bg-[#0A0A0F]'
                  }`}
                >
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-black ${
                      done
                        ? 'bg-emerald-400 text-zinc-950'
                        : current
                          ? 'bg-amber-400 text-zinc-950'
                          : 'bg-zinc-800 text-zinc-400'
                    }`}
                  >
                    {done ? '✓' : idx + 1}
                  </span>
                  <p className="mt-1.5 text-xs font-extrabold text-white">
                    {stopLabel}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    {idx === 0
                      ? 'Start'
                      : idx === 1
                        ? 'Midway Stop'
                        : idx === 2
                          ? 'Near Home'
                          : 'Reached Home'}
                  </p>
                </div>
              );
            })}
          </div>
      </section>

      {/* Share Live Trip on WhatsApp to Parents */}
      <section className="rounded-3xl border border-white/10 bg-[#14141E]/95 p-5 shadow-2xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-white">
              Share Live Trip on WhatsApp to Parents
            </h3>
            <p className="text-xs text-zinc-400">
              Send Trip Host name, car number, and live route status in 1 tap
            </p>
          </div>

          <button
            type="button"
            onClick={handleShareWhatsapp}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-black text-zinc-950 transition hover:bg-emerald-400 sm:text-sm"
          >
            {sharedWhatsapp ? (
              <>
                <Check className="h-4 w-4" />
                Copied for WhatsApp ✓
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                Share Live Trip on WhatsApp to Parents
              </>
            )}
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-[#0D2219] p-4 text-xs leading-relaxed text-emerald-100">
          <pre className="whitespace-pre-wrap font-sans">{whatsappText}</pre>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-[#0A0A0F] px-4 py-3 text-xs font-semibold text-zinc-300">
          <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
          Phone numbers stay hidden • Trip location auto-deletes after 7 days.
        </div>
      </section>

      <DpmCallout visible={dpmView} step={4} />
    </div>
  );
}
