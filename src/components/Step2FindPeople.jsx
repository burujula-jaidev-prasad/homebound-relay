import { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  Car,
  Users,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  X,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { extractShortCityName } from '../data/simpleData';
import { DpmCallout } from './DpmCallout';
import { KinshipScanner } from './KinshipScanner';

const TRUST_FILTERS = [
  'All Verified',
  'Same College',
  'Same Hometown / Family',
];

const POSTER_GRADIENTS = [
  'from-[#E50914]/35 via-[#181826] to-[#0A0A0F]',
  'from-emerald-500/30 via-[#181826] to-[#0A0A0F]',
  'from-amber-500/30 via-[#181826] to-[#0A0A0F]',
  'from-sky-500/30 via-[#181826] to-[#0A0A0F]',
  'from-fuchsia-500/30 via-[#181826] to-[#0A0A0F]',
];

export function Step2FindPeople({
  rides,
  hometownCities,
  urgentRequests,
  onSelectRide,
  onAddUrgentRequest,
  onOfferUrgentLift,
  dpmView,
}) {
  const carouselRef = useRef(null);
  const [searchText, setSearchText] = useState('');
  const [selectedCityPill, setSelectedCityPill] = useState('All');
  const [selectedTrustFilter, setSelectedTrustFilter] = useState('All Verified');
  const [urgentModalOpen, setUrgentModalOpen] = useState(false);
  const [wavedRides, setWavedRides] = useState({});

  const handleWave = (e, rideId) => {
    e.stopPropagation();
    setWavedRides((prev) => ({ ...prev, [rideId]: true }));
  };

  const [urgentFrom, setUrgentFrom] = useState('Bengaluru');
  const [urgentTo, setUrgentTo] = useState('Kochi');
  const [urgentReason, setUrgentReason] = useState(
    'Train Waitlist (WL-42) — need a ride home tonight or tomorrow morning',
  );
  const [urgentShare, setUrgentShare] = useState(1150);

  const destinationPills = useMemo(() => {
    const base = ['All', 'To Kochi', 'To Thrissur', 'To Madurai', 'To Hyderabad/Anantapur'];
    const custom = hometownCities
      .map((c) => extractShortCityName(c))
      .filter(
        (short) =>
          short &&
          !['kochi', 'thrissur', 'madurai', 'hyderabad / anantapur'].includes(
            short.toLowerCase(),
          ),
      )
      .map((short) => `To ${short}`);
    return [...base, ...custom];
  }, [hometownCities]);

  const filteredRides = useMemo(() => {
    return rides.filter((ride) => {
      const q = searchText.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ride.origin.toLowerCase().includes(q) ||
        ride.destination.toLowerCase().includes(q) ||
        ride.via.toLowerCase().includes(q) ||
        ride.hostName.toLowerCase().includes(q) ||
        ride.hostBadge.toLowerCase().includes(q) ||
        ride.carModel.toLowerCase().includes(q);

      let matchesCity = true;
      if (selectedCityPill !== 'All') {
        const target = selectedCityPill.replace(/^To\s+/i, '').toLowerCase();
        if (target.includes('hyderabad')) {
          matchesCity =
            ride.destination.toLowerCase().includes('hyderabad') ||
            ride.via.toLowerCase().includes('anantapur') ||
            ride.hostBadge.toLowerCase().includes('anantapur');
        } else {
          matchesCity =
            ride.destination.toLowerCase().includes(target) ||
            ride.via.toLowerCase().includes(target) ||
            ride.hostBadge.toLowerCase().includes(target);
        }
      }

      const matchesTrust =
        selectedTrustFilter === 'All Verified' ||
        (ride.filterTags || []).includes(selectedTrustFilter);

      return matchesSearch && matchesCity && matchesTrust;
    });
  }, [rides, searchText, selectedCityPill, selectedTrustFilter]);

  const scrollCarousel = (dir) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const handleUrgentSubmit = (e) => {
    e.preventDefault();
    if (!urgentFrom.trim() || !urgentTo.trim() || !urgentReason.trim()) return;
    onAddUrgentRequest({
      from: urgentFrom.trim(),
      to: urgentTo.trim(),
      reason: urgentReason.trim(),
      fairShare: Number(urgentShare) || 1100,
    });
    setUrgentModalOpen(false);
  };

  return (
    <div className="animate-step-in space-y-6">
      {/* Live Own-People Scanner */}
      <KinshipScanner
        rides={rides}
        selectedTrustFilter={selectedTrustFilter}
        onFilterByCircle={setSelectedTrustFilter}
        onSelectRide={onSelectRide}
      />

      {/* Quick Search & 1-Tap Filter Bar */}
      <section className="rounded-3xl border border-white/10 bg-[#14141E]/90 p-4 shadow-xl backdrop-blur-xl sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search city, batchmate, or car (Kochi, Thrissur, Madurai, Hyderabad)..."
              className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] py-2.5 pl-10 pr-8 text-sm text-white placeholder:text-zinc-500 focus:border-[#E50914] focus:outline-none"
            />
            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setUrgentModalOpen(true)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/15 px-4 py-2.5 text-xs font-extrabold text-amber-300 transition hover:bg-amber-500/25 sm:text-sm"
          >
            <AlertCircle className="h-4 w-4 text-amber-400" />
            Post Urgent Ride Request (Train Waitlist)
          </button>
        </div>

        {/* Quick Destination Pills */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          {destinationPills.map((pill) => {
            const active = selectedCityPill === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => setSelectedCityPill(pill)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'border-white bg-white text-zinc-950 shadow-sm'
                    : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>

        {/* 3 Trust Filter Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            Circle:
          </span>
          {TRUST_FILTERS.map((chip) => {
            const active = selectedTrustFilter === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setSelectedTrustFilter(chip)}
                className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                  active
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                    : 'border-white/10 bg-[#0A0A0F] text-zinc-400 hover:text-white'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </section>

      {/* Netflix-Style "Trending Campus Routes" Horizontal Poster Carousel */}
      {filteredRides.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Flame className="h-4 w-4 text-[#E50914]" />
              <h2 className="text-base font-black tracking-tight text-white sm:text-lg">
                Trending Batchmate &amp; Family Rides
              </h2>
            </div>

            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll rides left"
                className="rounded-full border border-white/15 bg-white/5 p-1.5 text-zinc-300 hover:bg-white/15 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll rides right"
                className="rounded-full border border-white/15 bg-white/5 p-1.5 text-zinc-300 hover:bg-white/15 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="no-scrollbar -mx-4 flex gap-3.5 overflow-x-auto px-4 pb-3 pt-1 sm:mx-0 sm:px-0"
          >
            {filteredRides.map((ride, idx) => {
              const grad = POSTER_GRADIENTS[idx % POSTER_GRADIENTS.length];
              return (
                <button
                  key={`poster-${ride.id}`}
                  type="button"
                  onClick={() => onSelectRide(ride)}
                  style={{ '--stagger': idx }}
                  className={`animate-card-reveal nf-card group relative flex w-64 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${grad} p-4 text-left sm:w-72`}
                >
                  {/* Big Netflix Rank Number Watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-4 select-none text-7xl font-black text-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:text-white/15"
                  >
                    {idx + 1}
                  </span>

                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center gap-2">
                      {ride.isCabSplit ? (
                        <span className="rounded bg-amber-400 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-zinc-950">
                          Cab Split 3/4
                        </span>
                      ) : (
                        <span className="rounded bg-[#E50914] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                          Top Match
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {ride.seatsLeft} seat{ride.seatsLeft > 1 ? 's' : ''} left
                      </span>
                    </div>

                    <p className="text-base font-black text-white">
                      {ride.origin} → {ride.destination}
                    </p>
                    <p className="text-xs font-medium text-zinc-300">
                      {ride.hostName} • {ride.hostBadge}
                    </p>
                    <p className="text-[11px] text-zinc-400">{ride.carModel}</p>
                    {ride.vibeTag && (
                      <span className="inline-block rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                        {ride.vibeTag}
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <div>
                      <span className="block text-[10px] font-bold uppercase text-zinc-400">
                        Fair Fuel Share
                      </span>
                      <span className="text-base font-black text-white">
                        ₹{ride.fairShare.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-black text-zinc-950 transition group-hover:bg-[#E50914] group-hover:text-white">
                      Connect
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Urgent Requests Strip */}
      {urgentRequests.length > 0 && (
        <section className="rounded-3xl border border-amber-400/35 bg-amber-500/10 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300 sm:text-sm">
              <AlertCircle className="h-4 w-4 text-amber-400" />
              Urgent Ride Requests (Train Waitlist / Last-Minute)
            </h3>
            <span className="text-xs font-bold text-amber-200">
              {urgentRequests.filter((u) => !u.offered).length} waiting
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {urgentRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col justify-between gap-2.5 rounded-2xl border border-white/10 bg-[#14141E] p-3.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-white">
                      {req.from} → {req.to}
                    </span>
                    <span className="text-xs font-bold text-emerald-300">
                      Fair Share: ₹{req.fairShare.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-zinc-300">
                    {req.name} • <span className="text-emerald-300">{req.badge}</span>
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{req.reason}</p>
                </div>

                {req.offered ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Seat Offered • Ready to Connect
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOfferUrgentLift(req.id)}
                    className="self-start rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-extrabold text-zinc-950 hover:bg-amber-300"
                  >
                    Offer a Seat to {req.name.split(' ')[0]}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Full Clean Ride List (Quick-Scan BlaBlaCar Rows) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <p className="text-xs font-semibold text-zinc-400 sm:text-sm">
            All Matching Rides (<strong className="text-white">{filteredRides.length}</strong>)
          </p>
          <span className="text-xs text-zinc-500">Tap any ride to connect</span>
        </div>

        {filteredRides.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 bg-[#14141E]/60 p-8 text-center">
            <p className="text-sm font-bold text-white">
              No matching rides for this filter right now
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Try clearing your filter or post an Urgent Ride Request so batchmates see you.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchText('');
                setSelectedCityPill('All');
                setSelectedTrustFilter('All Verified');
              }}
              className="mt-3 rounded-xl bg-[#E50914] px-4 py-2 text-xs font-bold text-white hover:bg-red-600"
            >
              Show All Rides
            </button>
          </div>
        ) : (
          filteredRides.map((ride, idx) => (
            <article
              key={ride.id}
              onClick={() => onSelectRide(ride)}
              style={{ '--stagger': idx }}
              className={`animate-card-reveal nf-card group cursor-pointer rounded-2xl border bg-[#14141E]/90 p-4 sm:p-5 ${
                ride.isCabSplit
                  ? 'border-amber-400/40'
                  : 'border-white/10 hover:border-[#E50914]/60'
              }`}
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-extrabold text-white sm:text-lg">
                      {ride.origin} → {ride.destination}
                    </span>
                    <span className="text-xs font-medium text-zinc-400">
                      ({ride.via})
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-300">
                      {ride.dateTime}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-white">
                      {ride.hostName}
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      {ride.hostBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      College/Invite Checked ✓
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-medium text-zinc-300">
                      <Car className="h-3.5 w-3.5 text-amber-400" />
                      {ride.carModel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-zinc-300">
                      <Users className="h-3.5 w-3.5 text-emerald-400" />
                      {ride.isCabSplit
                        ? ride.cabSplitNote || `${ride.seatsLeft} Seat Left to Lock Cab`
                        : `${ride.seatsLeft} seat${ride.seatsLeft > 1 ? 's' : ''} left`}
                    </span>
                    {ride.vibeTag && (
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                        {ride.vibeTag}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3 md:flex-col md:items-end md:border-t-0 md:pt-0">
                  <div className="md:text-right">
                    <span className="block text-[11px] font-bold uppercase tracking-wide text-zinc-500">
                      Fair Fuel Share
                    </span>
                    <span className="text-xl font-black text-white">
                      ₹{ride.fairShare.toLocaleString('en-IN')}
                      <span className="text-xs font-medium text-zinc-400">/seat</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleWave(e, ride.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                        wavedRides[ride.id]
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                          : 'border-white/15 bg-white/5 text-zinc-300 hover:bg-white/15'
                      }`}
                    >
                      <span className={wavedRides[ride.id] ? 'animate-wave' : ''}>👋</span>{' '}
                      {wavedRides[ride.id] ? 'Waved!' : 'Wave'}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectRide(ride);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#E50914] px-4 py-2.5 text-xs font-black text-white shadow-md shadow-red-600/25 transition group-hover:bg-red-600 sm:text-sm"
                    >
                      Connect
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Post Urgent Ride Request Modal (portaled) */}
      {urgentModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="urgent-modal-title"
          >
            <div className="animate-step-in max-h-[90vh] w-full overflow-y-auto rounded-t-3xl border border-white/15 bg-[#14141E] p-5 text-white shadow-2xl sm:max-w-md sm:rounded-2xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 id="urgent-modal-title" className="text-base font-extrabold text-white">
                  Post Urgent Ride Request
                </h3>
                <button
                  type="button"
                  onClick={() => setUrgentModalOpen(false)}
                  aria-label="Close urgent request modal"
                  className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleUrgentSubmit} className="mt-4 space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      From
                    </label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-amber-400" />
                      <input
                        type="text"
                        required
                        value={urgentFrom}
                        onChange={(e) => setUrgentFrom(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] py-2 pl-8 pr-3 text-sm text-white focus:border-[#E50914] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      To
                    </label>
                    <input
                      type="text"
                      required
                      value={urgentTo}
                      onChange={(e) => setUrgentTo(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-zinc-400">
                    Why it&apos;s urgent (e.g. Train Waitlist)
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={urgentReason}
                    onChange={(e) => setUrgentReason(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-zinc-400">
                    Fair Fuel Share You Can Pay (₹)
                  </label>
                  <input
                    type="number"
                    min={200}
                    max={5000}
                    step={50}
                    value={urgentShare}
                    onChange={(e) => setUrgentShare(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3 py-2 text-sm font-bold text-white focus:border-[#E50914] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setUrgentModalOpen(false)}
                    className="rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-zinc-300 hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#E50914] px-5 py-2 text-xs font-extrabold text-white hover:bg-red-600"
                  >
                    Post Urgent Request
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )}

      <DpmCallout visible={dpmView} step={2} />
    </div>
  );
}
