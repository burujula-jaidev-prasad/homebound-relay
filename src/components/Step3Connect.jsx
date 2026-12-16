import { useState } from 'react';
import {
  Users,
  MapPin,
  MessageCircle,
  Send,
  ArrowRight,
  ArrowLeft,
  Car,
  CheckCircle2,
} from 'lucide-react';
import { DpmCallout } from './DpmCallout';

const QUICK_FRIENDLY_MESSAGES = [
  "Hi! I'm from the same college, can I join with 1 backpack?",
  'Will you pass near Salem bypass?',
];

export function Step3Connect({
  ride,
  profile,
  selectedPickupDrop,
  onChangePickupDrop,
  chatMessages,
  onSendChat,
  onConfirmToSafePay,
  onBackToFind,
  dpmView,
}) {
  const [customMsg, setCustomMsg] = useState('');

  if (!ride) {
    return (
      <div className="animate-step-in rounded-3xl border border-white/10 bg-[#14141E] p-8 text-center">
        <p className="text-base font-bold text-white">
          Pick a ride first to connect with a Trip Host
        </p>
        <button
          type="button"
          onClick={onBackToFind}
          className="mt-4 rounded-xl bg-[#E50914] px-5 py-2.5 text-sm font-bold text-white hover:bg-red-600"
        >
          Go to 2. Find People
        </button>
        <DpmCallout visible={dpmView} step={3} />
      </div>
    );
  }

  const pickupOptions = ride.pickupDropOptions || [
    `${ride.origin} Main Hub → ${ride.destination} City Drop`,
  ];

  const handleSend = (text) => {
    const clean = text.trim();
    if (!clean) return;
    onSendChat(clean, ride);
    setCustomMsg('');
  };

  return (
    <div className="animate-step-in mx-auto max-w-2xl space-y-5">
      <button
        type="button"
        onClick={onBackToFind}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-white sm:text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to 2. Find People
      </button>

      {/* "How You Know Each Other" Trust Card */}
      <section className="rounded-3xl border border-white/10 bg-[#14141E]/95 p-5 shadow-2xl sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
              <Users className="h-3.5 w-3.5" />
              How You Know Each Other
            </span>
            <h2 className="mt-2.5 text-lg font-black text-white sm:text-xl">
              {ride.hostName} • {ride.origin} → {ride.destination}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">
              Trip Host / Car Owner (Batchmate / Alumni) • {ride.dateTime} • {ride.via}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A0A0F] px-4 py-2 text-right">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Fair Fuel Share
            </span>
            <span className="text-xl font-black text-white">
              ₹{ride.fairShare.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
          <p className="flex items-center gap-2 text-sm font-bold text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {ride.howYouKnow}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1 font-medium">
              <Car className="h-3.5 w-3.5 text-amber-400" />
              {ride.carModel} ({ride.carPlate})
            </span>
            <span>Your Profile: {profile.name} ({profile.college})</span>
          </div>
        </div>

        {/* Pickup & Drop Selector */}
        <div className="mt-5">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
            Choose Pickup &amp; Drop
          </label>
          <select
            value={selectedPickupDrop || pickupOptions[0]}
            onChange={(e) => onChangePickupDrop(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-3.5 py-2.5 text-sm font-medium text-white focus:border-[#E50914] focus:outline-none"
          >
            {pickupOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Built-in Quick Chat */}
      <section className="rounded-3xl border border-white/10 bg-[#14141E]/95 p-5 shadow-2xl sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-white sm:text-base">
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            Quick Chat with {(ride.chatPartnerName || ride.hostName).split(' ')[0]}
          </h3>
          <span className="text-[11px] font-semibold text-zinc-500">
            Phone numbers stay hidden
          </span>
        </div>

        <div className="max-h-60 space-y-2.5 overflow-y-auto rounded-2xl border border-white/10 bg-[#0A0A0F] p-3.5">
          {chatMessages.length === 0 ? (
            <p className="text-center text-xs text-zinc-500">
              Tap a quick message below to introduce yourself to your batchmate or Trip Host.
            </p>
          ) : (
            chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`animate-step-in flex ${
                  msg.sender === 'me' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs sm:text-sm ${
                    msg.sender === 'me'
                      ? 'bg-[#E50914] text-white'
                      : 'border border-white/10 bg-[#1C1C28] text-zinc-100'
                  }`}
                >
                  <p className="font-medium">{msg.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* 1-Tap Friendly Message Chips */}
        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK_FRIENDLY_MESSAGES.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleSend(q)}
              className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-left text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              “{q}”
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(customMsg);
          }}
          className="mt-3 flex gap-2"
        >
          <input
            type="text"
            value={customMsg}
            onChange={(e) => setCustomMsg(e.target.value)}
            placeholder="Write a quick message..."
            className="flex-1 rounded-xl border border-white/15 bg-[#0A0A0F] px-3.5 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-white hover:bg-white/20"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </section>

      {/* Primary CTA to Step 4 */}
      <button
        type="button"
        onClick={onConfirmToSafePay}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E50914] px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-red-600/30 transition hover:bg-red-600 sm:text-base"
      >
        Confirm &amp; Go to Safe Pay
        <ArrowRight className="h-4 w-4" />
      </button>

      <DpmCallout visible={dpmView} step={3} />
    </div>
  );
}
