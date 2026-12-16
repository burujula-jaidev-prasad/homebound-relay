import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  DEFAULT_HOMETOWN_CITIES,
  INITIAL_RIDES,
  INCOMING_HOST_REQUESTS,
  INITIAL_URGENT_REQUESTS,
  extractShortCityName,
  estimateFairFuelShare,
} from './data/simpleData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { HeaderBar } from './components/HeaderBar';
import { Step1Enroll } from './components/Step1Enroll';
import { Step2FindPeople } from './components/Step2FindPeople';
import { Step3Connect } from './components/Step3Connect';
import { Step4BookRide } from './components/Step4BookRide';
import { SafetyPrivacyModal } from './components/SafetyPrivacyModal';
import { ConfettiBurst } from './components/ConfettiBurst';
import { RelayAssistantBot } from './components/RelayAssistantBot';

const DEFAULT_PROFILE = {
  role: 'seeker',
  name: 'Jaidev Prasad',
  phone: '+91 98XXX XX410',
  email: 'jaidev.prasad@gmail.com',
  city: 'Bengaluru',
  workplaceOrCollege: '',
  college: 'Bengaluru',
  hometown: 'Kochi (Kerala)',
};

export function App() {
  const [currentStep, setCurrentStep] = useLocalStorage('hbr_step_v6', 1);
  const [dpmView, setDpmView] = useLocalStorage('hbr_dpm_v6', false);
  const [profile, setProfile] = useLocalStorage('hbr_profile_v6', DEFAULT_PROFILE);
  const [hometownCities, setHometownCities] = useLocalStorage(
    'hbr_cities_v6',
    DEFAULT_HOMETOWN_CITIES,
  );
  const [rides, setRides] = useLocalStorage('hbr_rides_v6', INITIAL_RIDES);
  const [urgentRequests, setUrgentRequests] = useLocalStorage(
    'hbr_urgent_v6',
    INITIAL_URGENT_REQUESTS,
  );
  const [incomingRequests, setIncomingRequests] = useLocalStorage(
    'hbr_host_reqs_v6',
    INCOMING_HOST_REQUESTS,
  );
  const [hostViewActive, setHostViewActive] = useLocalStorage(
    'hbr_host_view_v6',
    false,
  );
  const [selectedRideId, setSelectedRideId] = useLocalStorage(
    'hbr_selected_ride_v6',
    INITIAL_RIDES[0].id,
  );
  const [selectedPickupDrop, setSelectedPickupDrop] = useLocalStorage(
    'hbr_pickup_drop_v6',
    INITIAL_RIDES[0].pickupDropOptions[0],
  );
  const [chatByRide, setChatByRide] = useLocalStorage('hbr_chat_v6', {});
  const [stopIndex, setStopIndex] = useLocalStorage('hbr_stop_idx_v6', 0);

  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [confettiActive, setConfettiActive] = useState(false);

  const triggerConfetti = () => {
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 1600);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const rawSelectedRide =
    rides.find((r) => r.id === selectedRideId) || rides[0] || null;

  const enrichedRides = rides.map((r) => {
    if (r.vibeTag) return r;
    const match = INITIAL_RIDES.find((init) => init.id === r.id);
    return {
      ...r,
      vibeTag: match?.vibeTag || '🎵 Road-Trip Vibes • Chill Drive',
    };
  });

  const selectedRide =
    enrichedRides.find((r) => r.id === selectedRideId) || enrichedRides[0] || null;

  void rawSelectedRide;

  const handleAddHometownCity = (cityLabel) => {
    const clean = cityLabel.trim();
    if (!clean) return;
    const alreadyExists = hometownCities.some(
      (c) => c.toLowerCase() === clean.toLowerCase(),
    );
    if (!alreadyExists) {
      setHometownCities((prev) => [...prev, clean]);
      const shortName = extractShortCityName(clean);
      const est = estimateFairFuelShare('Bengaluru', shortName, 2);
      const samplePeerRide = {
        id: `ride-friend-${Date.now()}`,
        hostName: 'Rahul K.',
        hostBadge: `Verified Member • ${shortName}`,
        origin: 'Bengaluru',
        destination: shortName,
        via: 'via Highway Route',
        dateTime: 'Dec 23 • 6:30 AM',
        carModel: 'Maruti Brezza',
        carPlate: 'KA-03-JK-1947',
        fairShare: est.perSeat,
        seatsLeft: 2,
        totalSeats: 3,
        filterTags: ['Trusted Circle', 'Same Hometown / Family'],
        howYouKnow: `Trusted Community • Hometown: ${clean} • Profile Checked ✓`,
        pickupDropOptions: [
          `Electronic City Toll → ${shortName} Central`,
          `Silk Board → ${shortName} Bypass`,
        ],
        routeStops: ['Bengaluru Start', 'Midway Stop', `Near ${shortName}`, `${shortName} Home`],
        chatReply: `Sure! Happy to drop you right at ${shortName}. Seat approved!`,
      };
      setRides((prev) => [samplePeerRide, ...prev]);
      triggerConfetti();
      showToast(`Added ${clean} to cities, filters & sample rides`);
    }
  };

  const handleEnrollSeeker = () => {
    setHostViewActive(false);
    setCurrentStep(2);
    showToast('Welcome! Pick a verified ride going home below.');
  };

  const handlePublishHostRide = ({
    profile: hostProfile,
    carModel,
    carPlate,
    origin,
    destination,
    dateTime,
    seatsLeft,
    fairShare,
  }) => {
    const newRide = {
      id: `ride-host-${Date.now()}`,
      hostName: hostProfile.name,
      hostBadge: `${hostProfile.city || hostProfile.college} • ${extractShortCityName(hostProfile.hometown)}`,
      origin,
      destination,
      via: 'via Main Highway',
      dateTime,
      carModel,
      carPlate,
      fairShare,
      seatsLeft,
      totalSeats: seatsLeft,
      filterTags: ['Trusted Circle', 'Same Hometown / Family'],
      howYouKnow: `${hostProfile.city || hostProfile.college} • Phone & Email Checked ✓`,
      pickupDropOptions: [
        `${origin} Start Hub → ${destination} Main Drop`,
        `${origin} Bypass → ${destination} City Center`,
      ],
      routeStops: [`${origin} Start`, 'Midway Stop', `Near ${destination}`, `${destination} Home`],
      chatReply: 'Sure! Happy to share the drive home. Seat approved!',
    };

    setRides((prev) => [newRide, ...prev]);
    setSelectedRideId(newRide.id);
    setSelectedPickupDrop(newRide.pickupDropOptions[0]);
    setHostViewActive(true);
    triggerConfetti();
    showToast(`Your ride (${origin} → ${destination}) is now live!`);
  };

  const handleApproveHostRequest = (req) => {
    setIncomingRequests((prev) =>
      prev.map((item) =>
        item.id === req.id ? { ...item, status: 'approved' } : item,
      ),
    );
    const hostRide =
      rides.find((r) => r.hostName === profile.name) || rides[0];
    if (hostRide) {
      const destLabel = hostRide.destination || extractShortCityName(req.hometown);
      setRides((prev) =>
        prev.map((r) =>
          r.id === hostRide.id
            ? { ...r, chatPartnerName: req.riderName }
            : r,
        ),
      );
      setSelectedRideId(hostRide.id);
      setSelectedPickupDrop(req.pickupDrop);
      setChatByRide((prev) => ({
        ...prev,
        [hostRide.id]: [
          {
            id: `m-req-${Date.now()}`,
            sender: 'host',
            text: `Hi ${profile.name}! I'm ${req.riderName} (${req.riderBadge}). ${req.note}`,
          },
          {
            id: `m-acc-${Date.now() + 1}`,
            sender: 'me',
            text: `Approved your seat for ${destLabel}! Let's meet at ${req.pickupDrop.split('→')[0].trim()}.`,
          },
        ],
      }));
    }
    setCurrentStep(3);
    showToast(`Approved ${req.riderName} • Connected!`);
  };

  const handleSelectRide = (ride) => {
    setSelectedRideId(ride.id);
    setSelectedPickupDrop(ride.pickupDropOptions?.[0] || `${ride.origin} → ${ride.destination}`);
    setStopIndex(0);
    setCurrentStep(3);
  };

  const handleSendChat = (text, ride) => {
    const rideId = ride.id;
    const replyText =
      ride.chatReply || 'Sure! Happy to share the drive home. Seat approved!';
    setChatByRide((prev) => {
      const existing = prev[rideId] || [];
      return {
        ...prev,
        [rideId]: [
          ...existing,
          { id: `u-${Date.now()}`, sender: 'me', text },
          { id: `r-${Date.now() + 1}`, sender: 'host', text: replyText },
        ],
      };
    });
  };

  const handleAddUrgentRequest = ({ from, to, reason, fairShare }) => {
    const newReq = {
      id: `urg-${Date.now()}`,
      name: profile.name || 'Jaidev',
      badge: `${profile.college} • Profile Checked ✓`,
      from,
      to,
      reason,
      fairShare,
      offered: false,
    };
    setUrgentRequests((prev) => [newReq, ...prev]);
    showToast('Urgent Ride Request posted to nearby hometown hosts!');
  };

  const handleOfferUrgentLift = (reqId) => {
    setUrgentRequests((prev) =>
      prev.map((u) => (u.id === reqId ? { ...u, offered: true } : u)),
    );
    showToast('Seat offered! Ready to connect.');
  };

  const handleConfirmToSafePay = () => {
    setStopIndex(0);
    setCurrentStep(4);
    showToast('Safe Pay locked! Share your 4-digit Start Code at pickup.');
  };

  const handleSimulateNextStop = () => {
    setStopIndex((prev) => {
      const next = Math.min(3, prev + 1);
      if (next === 3) {
        triggerConfetti();
        showToast('Reached Home ✓ Safe Pay released to Trip Host!');
      }
      return next;
    });
  };

  const handleResetDemo = () => {
    setCurrentStep(1);
    setProfile(DEFAULT_PROFILE);
    setHometownCities(DEFAULT_HOMETOWN_CITIES);
    setRides(INITIAL_RIDES);
    setUrgentRequests(INITIAL_URGENT_REQUESTS);
    setIncomingRequests(INCOMING_HOST_REQUESTS);
    setHostViewActive(false);
    setSelectedRideId(INITIAL_RIDES[0].id);
    setSelectedPickupDrop(INITIAL_RIDES[0].pickupDropOptions[0]);
    setChatByRide({});
    setStopIndex(0);
    showToast('Demo reset to default state');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0A0A0F] text-zinc-100">
      <HeaderBar
        currentStep={currentStep}
        onSelectStep={setCurrentStep}
        dpmView={dpmView}
        onToggleDpmView={() => setDpmView((v) => !v)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onResetDemo={handleResetDemo}
      />

      {toast && (
        <div className="animate-step-in fixed bottom-20 right-4 z-[90] flex max-w-sm items-center gap-2 rounded-2xl border border-emerald-500/40 bg-[#14141E] px-4 py-3 text-xs font-bold text-white shadow-2xl sm:right-5 sm:text-sm">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="flex-1">{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close message"
            className="text-zinc-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
        {currentStep === 1 && (
          <Step1Enroll
            profile={profile}
            onUpdateProfile={setProfile}
            hometownCities={hometownCities}
            onAddHometownCity={handleAddHometownCity}
            onEnrollSeeker={handleEnrollSeeker}
            onPublishHostRide={handlePublishHostRide}
            hostViewActive={hostViewActive}
            incomingRequests={incomingRequests}
            onApproveHostRequest={handleApproveHostRequest}
            onQuickJumpToRides={() => setCurrentStep(2)}
            dpmView={dpmView}
          />
        )}

        {currentStep === 2 && (
          <Step2FindPeople
            rides={enrichedRides}
            hometownCities={hometownCities}
            urgentRequests={urgentRequests}
            onSelectRide={handleSelectRide}
            onAddUrgentRequest={handleAddUrgentRequest}
            onOfferUrgentLift={handleOfferUrgentLift}
            dpmView={dpmView}
          />
        )}

        {currentStep === 3 && (
          <Step3Connect
            ride={selectedRide}
            profile={profile}
            selectedPickupDrop={selectedPickupDrop}
            onChangePickupDrop={setSelectedPickupDrop}
            chatMessages={selectedRide ? chatByRide[selectedRide.id] || [] : []}
            onSendChat={handleSendChat}
            onConfirmToSafePay={handleConfirmToSafePay}
            onBackToFind={() => setCurrentStep(2)}
            dpmView={dpmView}
          />
        )}

        {currentStep === 4 && (
          <Step4BookRide
            ride={selectedRide}
            profile={profile}
            pickupDrop={selectedPickupDrop}
            stopIndex={stopIndex}
            onSimulateNextStop={handleSimulateNextStop}
            onResetStops={() => setStopIndex(0)}
            onGoToFind={() => setCurrentStep(2)}
            dpmView={dpmView}
          />
        )}
      </main>

      <footer className="border-t border-white/10 bg-[#0A0A0F] py-4 text-center text-xs text-zinc-500">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <p>
            <strong className="text-white">HomeBound Relay</strong> • Trusted Hometown &amp; Community Seat-Sharing
          </p>
          <p>Profile Checked ✓ • Safe Pay • Phone Numbers Stay Hidden</p>
        </div>
      </footer>

      <SafetyPrivacyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />

      <ConfettiBurst active={confettiActive} />

      <RelayAssistantBot
        rides={enrichedRides}
        hometownCities={hometownCities}
        onSelectRide={handleSelectRide}
        onNavigateStep={setCurrentStep}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />
    </div>
  );
}

export default App;
