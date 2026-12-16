import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  MessageCircle,
  Send,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { KinshipEmblem } from './KinshipEmblem';

const BOT_QUICK_PROMPTS = [
  'Cheapest ride to Kochi?',
  'Family car to Thrissur?',
  'Show 4-Classmate Cab Split',
  'My train is on waitlist',
  'How does Safe Pay work?',
];

function buildBotReply(query, { rides, hometownCities }) {
  const q = query.toLowerCase();

  // Safe Pay / Privacy / Aadhaar questions
  if (
    q.includes('safe') ||
    q.includes('pay') ||
    q.includes('privacy') ||
    q.includes('aadhaar') ||
    q.includes('phone')
  ) {
    return {
      text: 'With Safe Pay, your fuel share stays protected and goes to the Trip Host only after you reach home! No Aadhaar or DigiLocker is required—just College/Work Email, LinkedIn, or Invite Code, and phone numbers stay hidden inside the app.',
      action: { type: 'privacy', label: 'Open Safety & Privacy ✓' },
    };
  }

  // Waitlist / Urgent
  if (q.includes('waitlist') || q.includes('urgent') || q.includes('train') || q.includes('wl')) {
    return {
      text: 'Stuck on a train waitlist? Post an Urgent Ride Request in Step 2 so verified batchmates and alumni heading home tonight can offer you an empty seat right away.',
      action: { type: 'step', step: 2, label: 'Go to 2. Find People' },
    };
  }

  // Cab Split
  if (q.includes('cab') || q.includes('split') || q.includes('ertiga') || q.includes('squad')) {
    const cab = rides.find((r) => r.isCabSplit) || rides[rides.length - 1];
    if (cab) {
      return {
        text: `Found the ${cab.hostName}! ${cab.hostBadge}. Fair Fuel Share is ₹${cab.fairShare.toLocaleString('en-IN')}/seat and there is ${cab.seatsLeft} seat left to lock the cab.`,
        action: { type: 'ride', ride: cab, label: 'Join Cab Split' },
      };
    }
  }

  // Family car
  if (q.includes('family') || q.includes('women') || q.includes('thrissur')) {
    const thrissurRide =
      rides.find(
        (r) =>
          r.destination.toLowerCase().includes('thrissur') ||
          r.carModel.toLowerCase().includes('family'),
      ) || rides[1];
    if (thrissurRide) {
      return {
        text: `${thrissurRide.hostName} (${thrissurRide.hostBadge}) is driving ${thrissurRide.origin} → ${thrissurRide.destination} in a ${thrissurRide.carModel} for ₹${thrissurRide.fairShare.toLocaleString('en-IN')}/seat!`,
        action: {
          type: 'ride',
          ride: thrissurRide,
          label: `Connect with ${thrissurRide.hostName.split(' ')[0]}`,
        },
      };
    }
  }

  // Specific city match (Kochi, Madurai, Hyderabad, Anantapur, or added friend city)
  const matchedCityRide = rides.find((r) => {
    const destWords = r.destination.toLowerCase().split(/[\s/]+/);
    const badgeWords = r.hostBadge.toLowerCase().split(/[\s/]+/);
    return (
      destWords.some((w) => w.length > 2 && q.includes(w)) ||
      badgeWords.some((w) => w.length > 2 && q.includes(w))
    );
  });

  if (matchedCityRide) {
    return {
      text: `Best match for ${matchedCityRide.destination}: ${matchedCityRide.hostName} (${matchedCityRide.hostBadge}) in a ${matchedCityRide.carModel} (${matchedCityRide.via}) for ₹${matchedCityRide.fairShare.toLocaleString('en-IN')}/seat.`,
      action: {
        type: 'ride',
        ride: matchedCityRide,
        label: `Open ${matchedCityRide.hostName.split(' ')[0]}'s Ride`,
      },
    };
  }

  // Cheapest / lowest
  if (q.includes('cheap') || q.includes('low') || q.includes('best') || q.includes('price')) {
    const cheapest = [...rides].sort((a, b) => a.fairShare - b.fairShare)[0];
    if (cheapest) {
      return {
        text: `Lowest Fair Fuel Share right now is ₹${cheapest.fairShare.toLocaleString('en-IN')}/seat with ${cheapest.hostName} (${cheapest.origin} → ${cheapest.destination}, ${cheapest.carModel}).`,
        action: {
          type: 'ride',
          ride: cheapest,
          label: `Connect with ${cheapest.hostName.split(' ')[0]}`,
        },
      };
    }
  }

  // Host / driving home
  if (q.includes('drive') || q.includes('host') || q.includes('offer') || q.includes('seat')) {
    return {
      text: 'Driving home with empty seats? Switch to "I\'m Driving Home" in Step 1—it auto-calculates Fair Fuel Share (fuel + tolls) and shows incoming requests from batchmates!',
      action: { type: 'step', step: 1, label: 'Open 1. Enter & Enroll' },
    };
  }

  // Fallback
  const cityNames = hometownCities.map((c) => c.split('(')[0].trim()).join(', ');
  return {
    text: `I can find rides to ${cityNames}, match you with family cars or the 4-Classmate Cab Split, or explain Safe Pay! Try asking about a city like "Kochi" or "Madurai".`,
    action: { type: 'step', step: 2, label: 'Browse All Rides' },
  };
}

export function RelayAssistantBot({
  rides,
  hometownCities,
  onSelectRide,
  onNavigateStep,
  onOpenPrivacy,
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'bot-welcome',
      sender: 'bot',
      text: "Hey! I'm Relay Buddy 👋 Ask me to find a batchmate ride, check the 4-Classmate Cab Split, or explain Safe Pay!",
      action: null,
    },
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const sendPrompt = (text) => {
    const clean = text.trim();
    if (!clean || typing) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = buildBotReply(clean, { rides, hometownCities });
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: reply.text,
          action: reply.action,
        },
      ]);
      setTyping(false);
    }, 450);
  };

  const handleActionClick = (action) => {
    if (!action) return;
    if (action.type === 'ride' && action.ride) {
      onSelectRide(action.ride);
      setOpen(false);
    } else if (action.type === 'step') {
      onNavigateStep(action.step);
      setOpen(false);
    } else if (action.type === 'privacy') {
      onOpenPrivacy();
    }
  };

  return createPortal(
    <>
      {/* Floating Gen-Z Chat Bot Launcher */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Relay Buddy AI Chatbot"
          className="group fixed bottom-5 right-5 z-[95] flex items-center gap-2.5 rounded-full border border-white/20 bg-gradient-to-r from-[#E50914] to-rose-600 px-4 py-3 text-xs font-black text-white shadow-2xl shadow-red-600/40 transition hover:scale-105 sm:text-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-80" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <MessageCircle className="h-4 w-4 transition-transform group-hover:rotate-12" />
          <span>Ask Relay Buddy</span>
        </button>
      )}

      {/* Chat Bot Popover Window */}
      {open && (
        <div
          role="dialog"
          aria-label="Relay Buddy Trip Assistant"
          className="animate-step-in fixed bottom-4 right-4 z-[95] flex h-[480px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#12121A]/95 text-white shadow-2xl backdrop-blur-2xl"
        >
          {/* Bot Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#E50914]/25 via-[#181826] to-[#12121A] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <KinshipEmblem size={30} />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-black text-white">
                    Relay Buddy
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    <Sparkles className="h-2.5 w-2.5" />
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400">
                  Instant ride finder &amp; Safe Pay guide
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Relay Buddy"
              className="rounded-xl p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs sm:text-sm"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`animate-step-in flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#E50914] font-semibold text-white'
                      : 'border border-white/10 bg-[#1C1C28] text-zinc-100'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.action && (
                    <button
                      type="button"
                      onClick={() => handleActionClick(msg.action)}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-black text-zinc-950 transition hover:bg-emerald-400"
                    >
                      {msg.action.label}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex items-start">
                <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-[#1C1C28] px-3.5 py-2.5">
                  <span className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span
                    className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-amber-400"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="animate-typing-dot h-1.5 w-1.5 rounded-full bg-[#E50914]"
                    style={{ animationDelay: '300ms' }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* 1-Tap Quick Prompts */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#0A0A0F]/80 px-3 py-2">
            {BOT_QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendPrompt(prompt)}
                className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-zinc-300 transition hover:border-amber-400/50 hover:text-amber-300"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#0A0A0F] p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Kochi, Cab Split, Safe Pay..."
              className="flex-1 rounded-xl border border-white/15 bg-[#14141E] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[#E50914] focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              aria-label="Send to Relay Buddy"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E50914] text-white transition hover:bg-red-600"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>,
    document.body,
  );
}
