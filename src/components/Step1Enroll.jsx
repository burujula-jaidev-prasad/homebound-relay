import { useMemo, useState } from 'react';
import {
  UserCheck,
  CarFront,
  Plus,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Users,
  MapPin,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  estimateFairFuelShare,
  extractShortCityName,
} from '../data/simpleData';
import { DpmCallout } from './DpmCallout';

export function Step1Enroll({
  profile,
  onUpdateProfile,
  hometownCities,
  onAddHometownCity,
  onEnrollSeeker,
  onPublishHostRide,
  hostViewActive,
  incomingRequests,
  onApproveHostRequest,
  onQuickJumpToRides,
  dpmView,
}) {
  const [role, setRole] = useState(profile.role || 'seeker');
  const [name, setName] = useState(profile.name || 'Jaidev Prasad');
  const [phone, setPhone] = useState(profile.phone || '+91 98XXX XX410');
  const [email, setEmail] = useState(
    profile.email || 'jaidev.prasad@gmail.com',
  );
  const [city, setCity] = useState(profile.city || 'Bengaluru');
  const [workplaceOrCollege, setWorkplaceOrCollege] = useState(
    profile.workplaceOrCollege || '',
  );
  const [hometown, setHometown] = useState(
    profile.hometown || hometownCities[0],
  );

  // "+ Add Friend's Place"
  const [addingCity, setAddingCity] = useState(false);
  const [newCityInput, setNewCityInput] = useState('');

  // Extra fields when "I'm Driving Home" (Trip Host) is selected
  const [carDetails, setCarDetails] = useState('Mahindra XUV700 • KA-01-AB-4321');
  const [originCity, setOriginCity] = useState('Bengaluru');
  const [destinationCity, setDestinationCity] = useState(
    extractShortCityName(profile.hometown || hometownCities[0]),
  );
  const [travelDate, setTravelDate] = useState('Dec 23 • 6:00 AM');
  const [emptySeats, setEmptySeats] = useState(2);

  const fuelEstimate = useMemo(
    () => estimateFairFuelShare(originCity, destinationCity, emptySeats),
    [originCity, destinationCity, emptySeats],
  );

  const handleAddCitySubmit = () => {
    const trimmed = newCityInput.trim();
    if (!trimmed) return;
    onAddHometownCity(trimmed);
    setHometown(trimmed);
    setDestinationCity(extractShortCityName(trimmed));
    setNewCityInput('');
    setAddingCity(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const orgLabel = workplaceOrCollege.trim() || city.trim() || 'Bengaluru';
    const updatedProfile = {
      role,
      name: name.trim() || 'Jaidev Prasad',
      phone: phone.trim() || '+91 98XXX XX410',
      email: email.trim() || 'jaidev.prasad@gmail.com',
      city: city.trim() || 'Bengaluru',
      workplaceOrCollege: workplaceOrCollege.trim(),
      college: orgLabel,
      hometown,
    };
    onUpdateProfile(updatedProfile);

    if (role === 'seeker') {
      onEnrollSeeker(updatedProfile);
    } else {
      const [carModelPart, carPlatePart] = carDetails
        .split('•')
        .map((s) => s.trim());
      onPublishHostRide({
        profile: updatedProfile,
        carModel: carModelPart || carDetails.trim() || 'Mahindra XUV700',
        carPlate: carPlatePart || 'KA-01-AB-4321',
        origin: originCity.trim() || 'Bengaluru',
        destination: destinationCity.trim() || extractShortCityName(hometown),
        dateTime: travelDate,
        seatsLeft: Number(emptySeats),
        fairShare: fuelEstimate.perSeat,
      });
    }
  };

  return (
    <div className="animate-step-in space-y-6">
      {/* Netflix-Style Cinematic Hero Banner with Highway Motion */}
      <section className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#181826] via-[#12101A] to-[#0A0A0F] p-5 shadow-2xl sm:p-8">
        {/* Animated Highway Headlight / Tail-light Streaks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="animate-highway-streak absolute left-0 top-10 h-0.5 w-52 bg-gradient-to-r from-transparent via-[#E50914] to-amber-400 opacity-75 blur-[1px]" />
          <div className="animate-highway-streak-slow absolute left-0 bottom-8 h-0.5 w-64 bg-gradient-to-r from-transparent via-emerald-400 to-sky-400 opacity-60 blur-[1px]" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E50914]/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
          {/* Moving Highway Lane Dashes */}
          <div className="road-dashes absolute inset-x-0 bottom-2 h-0.5 opacity-40" />
        </div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-md bg-[#E50914] px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-md shadow-red-600/30">
              <span className="animate-badge-shine pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <Sparkles className="h-3 w-3" />
              Featured Festive Rush • Dec 23
            </span>
            <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
              98% Match • Trusted Hometown Circle
            </span>
          </div>

          <h1 className="text-2xl font-black tracking-tight text-white sm:text-4xl">
            Skip ₹11k Surge Flights.{' '}
            <span className="bg-gradient-to-r from-amber-300 via-white to-emerald-300 bg-clip-text text-transparent">
              Ride Home With People You Trust.
            </span>
          </h1>

          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            No commercial drivers. No random strangers. Travel home with verified friends, coworkers &amp; families from your hometown.
          </p>

          {/* Live Gen-Z Savings & Pulse Delighter Strip */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-bold text-amber-300">
              ⚡ ₹10,650 Avg Saved vs Surge Flights
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-bold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              28 Verified Riders Active Now
            </span>
          </div>

          {/* 1-Tap Instant Convenience Hero Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onQuickJumpToRides}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-black text-zinc-950 shadow-lg transition hover:scale-[1.02] hover:bg-zinc-200"
            >
              <Play className="h-4 w-4 fill-zinc-950" />
              Browse Rides Now (1-Tap)
            </button>

            <button
              type="button"
              onClick={() => setRole('host')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <CarFront className="h-4 w-4 text-amber-400" />
              I&apos;m Driving Home
            </button>
          </div>
        </div>
      </section>

      {/* Main 10-Second Enrollment Card */}
      <section className="rounded-3xl border border-white/10 bg-[#14141E]/90 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
        {/* Clean 2-Tab Role Switcher */}
        <div className="mb-6 grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-[#0A0A0F] p-1.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setRole('seeker')}
            className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
              role === 'seeker'
                ? 'bg-[#E50914] text-white shadow-lg shadow-red-600/25'
                : 'text-zinc-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <UserCheck className="h-4 w-4" />
            I Need a Seat (Seat Seeker)
          </button>
          <button
            type="button"
            onClick={() => setRole('host')}
            className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
              role === 'host'
                ? 'bg-[#E50914] text-white shadow-lg shadow-red-600/25'
                : 'text-zinc-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <CarFront className="h-4 w-4" />
            I&apos;m Driving Home (Trip Host — Friends / Work / Family)
          </button>
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-white">
              Sign Up
            </h2>
            <p className="text-xs text-zinc-400 sm:text-sm">
              Enter your details to view or share rides going home
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            No Aadhaar or DigiLocker required
          </span>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-5">
          {/* Normal Sign-Up Fields: Full Name, Mobile Number, Email, Current City */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jaidev Prasad"
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm font-medium text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Mobile Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XX410"
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm font-medium text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jaidev.prasad@gmail.com"
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm font-medium text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Current City
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Bengaluru"
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm font-medium text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-400">
                Workplace or College <span className="font-normal normal-case text-zinc-500">(Optional)</span>
              </label>
              <input
                type="text"
                value={workplaceOrCollege}
                onChange={(e) => setWorkplaceOrCollege(e.target.value)}
                placeholder="e.g. Infosys, TCS, or Christ University"
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm font-medium text-white placeholder:text-zinc-500 focus:border-[#E50914] focus:outline-none"
              />
            </div>
          </div>

          {/* Hometown City Pills + Add Friend's Place */}
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-400">
              Hometown City / Region
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {hometownCities.map((city) => {
                const active = hometown === city;
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => {
                      setHometown(city);
                      setDestinationCity(extractShortCityName(city));
                    }}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-white bg-white text-zinc-950 shadow-sm'
                        : 'border-white/15 bg-white/5 text-zinc-300 hover:border-white/35 hover:text-white'
                    }`}
                  >
                    {city}
                  </button>
                );
              })}

              {!addingCity ? (
                <button
                  type="button"
                  onClick={() => setAddingCity(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-dashed border-amber-400/60 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Friend&apos;s Place
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={newCityInput}
                    onChange={(e) => setNewCityInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCitySubmit();
                      }
                    }}
                    placeholder="e.g. Kozhikode or Vijayawada"
                    className="rounded-full border border-amber-400 bg-[#0A0A0F] px-3.5 py-1.5 text-xs font-medium text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddCitySubmit}
                    className="rounded-full bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-zinc-950 hover:bg-amber-300"
                  >
                    Add
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 3 Extra Fields for "I'm Driving Home" */}
          {role === 'host' && (
            <div className="animate-step-in space-y-4 rounded-2xl border border-amber-400/30 bg-[#0A0A0F]/90 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-amber-300">
                <CarFront className="h-4 w-4" />
                Car Owner (Trip Host) Details
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-zinc-400">
                  1. Car Model &amp; Number Plate
                </label>
                <input
                  type="text"
                  required
                  value={carDetails}
                  onChange={(e) => setCarDetails(e.target.value)}
                  placeholder="Mahindra XUV700 • KA-01-AB-4321"
                  className="w-full rounded-xl border border-white/15 bg-[#14141E] px-3.5 py-2.5 text-sm font-medium text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-zinc-400">
                    2. From (Origin)
                  </label>
                  <input
                    type="text"
                    required
                    value={originCity}
                    onChange={(e) => setOriginCity(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#14141E] px-3.5 py-2.5 text-sm font-medium text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-zinc-400">
                    To (Destination)
                  </label>
                  <input
                    type="text"
                    required
                    value={destinationCity}
                    onChange={(e) => setDestinationCity(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#14141E] px-3.5 py-2.5 text-sm font-medium text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-zinc-400">
                    Date &amp; Time
                  </label>
                  <input
                    type="text"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#14141E] px-3.5 py-2.5 text-sm font-medium text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-zinc-400">
                    3. Empty Seats (1–3)
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setEmptySeats(num)}
                        className={`flex-1 rounded-xl border py-2.5 text-sm font-bold transition ${
                          emptySeats === num
                            ? 'border-amber-400 bg-amber-400 text-zinc-950'
                            : 'border-white/15 bg-[#14141E] text-zinc-300 hover:bg-white/5'
                        }`}
                      >
                        {num} {num === 1 ? 'Seat' : 'Seats'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-bold text-emerald-300">
                      Auto-Calculated Fair Fuel Share
                    </span>
                    <span className="text-lg font-extrabold text-white">
                      ₹{fuelEstimate.perSeat.toLocaleString('en-IN')}/seat
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-emerald-200/80">
                    Splits fuel (₹{fuelEstimate.fuelCost.toLocaleString('en-IN')}) + tolls (₹{fuelEstimate.toll}) equally so Trip Hosts never overcharge.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Submit CTA */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E50914] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-red-600/30 transition hover:bg-red-600 sm:text-base"
          >
            {role === 'seeker'
              ? 'Continue & Find Rides Going Home →'
              : 'Publish My Ride & See Incoming Requests →'}
          </button>
        </form>
      </section>

      {/* Host Connection View */}
      {role === 'host' && hostViewActive && (
        <section className="animate-step-in rounded-3xl border border-emerald-500/35 bg-[#14141E] p-5 shadow-2xl sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Your Ride is Live!
              </span>
              <h3 className="mt-2 text-lg font-extrabold text-white">
                Host Connection View — Incoming Seat Requests
              </h3>
              <p className="text-xs text-zinc-400 sm:text-sm">
                Verified members &amp; hometown peers who want to join your car
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400">
              <Users className="h-4 w-4 text-emerald-400" />
              {incomingRequests.length} incoming requests
            </span>
          </div>

          <div className="space-y-3">
            {incomingRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#0A0A0F] p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-extrabold text-white">
                      {req.riderName}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      {req.riderBadge}
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-xs font-semibold text-sky-400">
                    <MapPin className="h-3.5 w-3.5" />
                    Pickup &amp; Drop: {req.pickupDrop}
                  </p>
                  <p className="text-xs text-zinc-400">“{req.note}”</p>
                </div>

                <button
                  type="button"
                  onClick={() => onApproveHostRequest(req)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-zinc-950 transition hover:bg-emerald-400 sm:text-sm"
                >
                  Approve &amp; Connect
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <DpmCallout visible={dpmView} step={1} />
    </div>
  );
}
