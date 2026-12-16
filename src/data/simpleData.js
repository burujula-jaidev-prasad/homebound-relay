export const DEFAULT_HOMETOWN_CITIES = [
  'Kochi (Kerala)',
  'Thrissur (Kerala)',
  'Madurai (Tamil Nadu)',
  'Hyderabad / Anantapur (TS/AP)',
  'Kozhikode (Kerala)',
  'Chennai (Tamil Nadu)',
];

export const VERIFICATION_CHOICES = [
  {
    id: 'email',
    label: 'College / Work Email OTP',
    placeholder: 'jaidev.mba26@college.edu',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    placeholder: 'linkedin.com/in/jaidev-mba26',
  },
  {
    id: 'invite',
    label: 'Classmate Invite Code (MBA26-HOME)',
    placeholder: 'MBA26-HOME',
  },
];

export function extractShortCityName(cityLabel) {
  return (cityLabel || '').split('(')[0].trim();
}

export function estimateFairFuelShare(origin, destination, seats) {
  const pair = `${origin} ${destination}`.toLowerCase();
  let distanceKm = 460;
  let toll = 680;

  if (pair.includes('kochi')) {
    distanceKm = 550;
    toll = 840;
  } else if (pair.includes('thrissur')) {
    distanceKm = 485;
    toll = 760;
  } else if (pair.includes('madurai')) {
    distanceKm = 435;
    toll = 690;
  } else if (pair.includes('hyderabad') || pair.includes('anantapur')) {
    distanceKm = 560;
    toll = 860;
  } else if (pair.includes('kozhikode')) {
    distanceKm = 360;
    toll = 520;
  } else if (pair.includes('chennai')) {
    distanceKm = 345;
    toll = 560;
  }

  const fuelCost = Math.round((distanceKm / 14.5) * 104);
  const totalCost = fuelCost + toll;
  const splitBy = Math.max(2, Number(seats || 2) + 1);
  const perSeat = Math.round(totalCost / splitBy / 10) * 10;

  return {
    distanceKm,
    fuelCost,
    toll,
    perSeat,
  };
}

export const INITIAL_RIDES = [
  {
    id: 'ride-kochi',
    hostName: 'Arjun Nair',
    hostBadge: 'MBA Batchmate • Kochi',
    origin: 'Bengaluru',
    destination: 'Kochi',
    via: 'via Salem, Palakkad',
    dateTime: 'Dec 23 • 5:30 AM',
    carModel: 'Mahindra XUV700',
    carPlate: 'KA-01-MN-4829',
    vibeTag: '🎧 Chill Playlist • Chai Stop',
    fairShare: 1150,
    seatsLeft: 2,
    totalSeats: 3,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: 'Same MBA Batch • 2 Mutual Friends • College Email Checked ✓',
    pickupDropOptions: [
      'Electronic City Toll → Edappally Junction',
      'Silk Board → Aluva Bypass',
      'Hosur Flyover → Vyttila Hub',
    ],
    routeStops: ['Bengaluru Start', 'Salem Stop', 'Palakkad Border', 'Kochi Home'],
    chatReply: 'Sure! Happy to have a batchmate along. Seat approved!',
  },
  {
    id: 'ride-thrissur',
    hostName: 'Annet M.',
    hostBadge: 'College Alumni • Thrissur Family',
    origin: 'Bengaluru',
    destination: 'Thrissur',
    via: 'via Coimbatore, Palakkad',
    dateTime: 'Dec 23 • 6:00 AM',
    carModel: 'Hyundai Creta (Family Travelling)',
    carPlate: 'KL-08-CD-2091',
    vibeTag: '👨‍👩‍👧 Family Snacks • Calm Drive',
    fairShare: 1080,
    seatsLeft: 2,
    totalSeats: 3,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: 'College Alumni • Family Travelling Together • College/Invite Checked ✓',
    pickupDropOptions: [
      'Electronic City Toll → Swaraj Round',
      'Attibele Toll → Mannuthy Bypass',
    ],
    routeStops: ['Bengaluru Start', 'Coimbatore Bypass', 'Palakkad', 'Thrissur Home'],
    chatReply: 'Welcome aboard! My parents are travelling too, plenty of room for a bag.',
  },
  {
    id: 'ride-madurai',
    hostName: 'Karthikeyan S.',
    hostBadge: "Alumni '24 • Madurai",
    origin: 'Bengaluru',
    destination: 'Madurai',
    via: 'via Salem, Dindigul',
    dateTime: 'Dec 23 • 6:30 AM',
    carModel: 'Innova Hycross',
    carPlate: 'TN-58-EF-7712',
    vibeTag: '⚡ Early Bird • Zero Traffic',
    fairShare: 1050,
    seatsLeft: 3,
    totalSeats: 3,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: "Alumni '24 • 3 Mutual Friends • College Email Checked ✓",
    pickupDropOptions: [
      'Silk Board → Mattuthavani',
      'Electronic City → Arapalayam',
    ],
    routeStops: ['Bengaluru Start', 'Salem Stop', 'Dindigul', 'Madurai Home'],
    chatReply: 'Yes! Passing right by Salem bypass around 9:30 AM. Seat approved!',
  },
  {
    id: 'ride-hyd-atp',
    hostName: 'Vikram Reddy',
    hostBadge: 'MBA Batchmate • Anantapur / Hyderabad',
    origin: 'Pune / Bengaluru',
    destination: 'Hyderabad',
    via: 'via Anantapur / Solapur',
    dateTime: 'Dec 23 • 5:45 AM',
    carModel: 'Kia Seltos',
    carPlate: 'TS-09-GH-5504',
    vibeTag: '☕ Highway Filter Coffee Stop',
    fairShare: 1180,
    seatsLeft: 2,
    totalSeats: 3,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: 'Same MBA Batch • Same Hometown Region • College/Invite Checked ✓',
    pickupDropOptions: [
      'Electronic City / Wakad → Gachibowli ORR',
      'Anantapur Bypass → Shamshabad',
    ],
    routeStops: ['Start Hub', 'Anantapur / Solapur', 'Kurnool Stop', 'Hyderabad Home'],
    chatReply: 'Glad to help a batchmate! Happy to stop near Anantapur bypass or Gachibowli.',
  },
  {
    id: 'ride-cab-split',
    hostName: 'Shared Outstation Ertiga',
    hostBadge: '3/4 Verified Classmates Joined • Kochi / Thrissur / Madurai Route',
    origin: 'Bengaluru',
    destination: 'Kochi / Thrissur / Madurai',
    via: 'via Salem, Palakkad',
    dateTime: 'Dec 23 • 7:00 AM',
    carModel: 'Shared Outstation Ertiga',
    carPlate: 'KA-05-CAB-3318',
    vibeTag: '🚗 Squad Vibes • 4-Way Split',
    fairShare: 1280,
    seatsLeft: 1,
    totalSeats: 4,
    isCabSplit: true,
    cabSplitNote: '1 Seat Left to Lock Cab',
    filterTags: ['Same College'],
    howYouKnow: '3 Verified MBA Classmates Already In • College/Invite Checked ✓',
    pickupDropOptions: [
      'Campus Main Gate → Kochi / Thrissur / Madurai Drop',
      'Electronic City Toll → Palakkad / Salem Drop',
    ],
    routeStops: ['Bengaluru Campus', 'Salem Stop', 'Palakkad / Thrissur', 'Kochi / Madurai'],
    chatReply: 'Awesome! With you joining, all 4 classmate seats are locked for the Ertiga!',
  },
  {
    id: 'ride-meera-kochi',
    hostName: 'Meera Menon',
    hostBadge: "MBA Batch '25 • Kochi Family Car",
    origin: 'Bengaluru',
    destination: 'Kochi',
    via: 'via Hosur, Thrissur Bypass',
    dateTime: 'Dec 23 • 7:15 AM',
    carModel: 'Honda City ZX (Women & Family)',
    carPlate: 'KL-07-BZ-6190',
    vibeTag: '🎵 Acoustic Roadtrip • Bakery Stop',
    fairShare: 1120,
    seatsLeft: 2,
    totalSeats: 3,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: "MBA Senior '25 • 4 Mutual Hostel Friends • College Email Checked ✓",
    pickupDropOptions: [
      'Indiranagar / Silk Board → Kakkanad / Edappally',
      'Electronic City Toll → Angamaly',
    ],
    routeStops: ['Bengaluru Start', 'Salem Breakfast', 'Thrissur Bypass', 'Kochi Home'],
    chatReply: 'Yay! Always great having college friends along. Seat reserved for you!',
  },
  {
    id: 'ride-nikhil-thrissur',
    hostName: 'Nikhil Varma',
    hostBadge: "Alumni '23 • Thrissur & Ernakulam",
    origin: 'Chennai',
    destination: 'Thrissur',
    via: 'via Vellore, Salem, Palakkad',
    dateTime: 'Dec 23 • 5:00 AM',
    carModel: 'Tata Harrier',
    carPlate: 'KL-08-TR-9041',
    vibeTag: '🎧 Lo-Fi Drive • Zero Rush',
    fairShare: 1240,
    seatsLeft: 2,
    totalSeats: 3,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: 'College Alumni • Same Thrissur District • LinkedIn Checked ✓',
    pickupDropOptions: [
      'Guindy / Koyambedu → Mannuthy / Swaraj Round',
      'Sriperumbudur Toll → Palakkad Bypass',
    ],
    routeStops: ['Chennai Start', 'Salem Stop', 'Palakkad', 'Thrissur Home'],
    chatReply: 'Hey! Leaving Guindy at 5 AM sharp. Happy to pick you up on the highway.',
  },
  {
    id: 'ride-surya-madurai',
    hostName: 'Surya Prakash',
    hostBadge: "B.Tech '22 Alumni • Madurai",
    origin: 'Chennai',
    destination: 'Madurai',
    via: 'via Villupuram, Trichy',
    dateTime: 'Dec 23 • 4:30 PM',
    carModel: 'Maruti XL6',
    carPlate: 'TN-58-AX-4412',
    vibeTag: '🌅 Sunset Highway • Tea Break',
    fairShare: 940,
    seatsLeft: 3,
    totalSeats: 4,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: 'College Alumni Chapter • Madurai Native • College/Invite Checked ✓',
    pickupDropOptions: [
      'Tambaram Bypass → Mattuthavani',
      'Perungalathur → KK Nagar Madurai',
    ],
    routeStops: ['Chennai Start', 'Villupuram', 'Trichy Bypass', 'Madurai Home'],
    chatReply: 'Awesome! Plenty of legroom in the XL6. See you at Tambaram!',
  },
  {
    id: 'ride-harsha-atp',
    hostName: 'Harsha Vardhan',
    hostBadge: "MBA Batch '26 • Anantapur",
    origin: 'Hyderabad',
    destination: 'Anantapur',
    via: 'via Jadcherla, Kurnool',
    dateTime: 'Dec 23 • 7:30 AM',
    carModel: 'Maruti Suzuki Ertiga',
    carPlate: 'AP-02-CQ-8814',
    vibeTag: '🎶 Telugu Indie • Zero Detour',
    fairShare: 690,
    seatsLeft: 2,
    totalSeats: 3,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: "Same MBA Batch '26 • Anantapur Hometown • College Email Checked ✓",
    pickupDropOptions: [
      'Gachibowli / Shamshabad → Clock Tower Anantapur',
      'Aramghar → Saptagiri Circle',
    ],
    routeStops: ['Hyderabad Start', 'Jadcherla', 'Kurnool Bypass', 'Anantapur Home'],
    chatReply: 'Done! Dropping right at Clock Tower by afternoon. Seat approved!',
  },
  {
    id: 'ride-sneha-hyd',
    hostName: 'Sneha & Family',
    hostBadge: "Senior Alumni '21 • Hyderabad Family",
    origin: 'Bengaluru',
    destination: 'Hyderabad',
    via: 'via Anantapur, Kurnool',
    dateTime: 'Dec 24 • 5:15 AM',
    carModel: 'Toyota Fortuner (Family Travelling)',
    carPlate: 'TS-09-FA-1122',
    vibeTag: '👨‍👩‍👧 Family Car • Huge Luggage Space',
    fairShare: 1220,
    seatsLeft: 2,
    totalSeats: 3,
    filterTags: ['Same College', 'Same Hometown / Family'],
    howYouKnow: "Alumni '21 • Spouse & Parents Onboard • LinkedIn Checked ✓",
    pickupDropOptions: [
      'Hebbal Flyover → Jubilee Hills / Gachibowli',
      'Yelahanka Bypass → Shamshabad ORR',
    ],
    routeStops: ['Bengaluru North', 'Anantapur Stop', 'Kurnool Toll', 'Hyderabad Home'],
    chatReply: 'We are travelling with family—super comfortable ride, you are most welcome!',
  },
  {
    id: 'ride-kozhikode-squad',
    hostName: 'Hostel Squad Innova',
    hostBadge: '2/4 Verified Classmates Joined • Kozhikode / Thrissur',
    origin: 'Bengaluru',
    destination: 'Kozhikode',
    via: 'via Mysuru, Wayanad / Thrissur',
    dateTime: 'Dec 23 • 9:00 PM',
    carModel: 'Shared Innova Crysta',
    carPlate: 'KA-01-CAB-7740',
    vibeTag: '🌙 Overnight Squad • Ghat Views',
    fairShare: 1350,
    seatsLeft: 2,
    totalSeats: 4,
    isCabSplit: true,
    cabSplitNote: '2 Seats Left to Lock Cab',
    filterTags: ['Same College'],
    howYouKnow: "2 Verified MBA Batch '26 Peers Joined • College/Invite Checked ✓",
    pickupDropOptions: [
      'Campus Hostel Gate → Kozhikode Beach / Bus Stand',
      'Mysuru Road Satellite → Kalpetta / Kozhikode',
    ],
    routeStops: ['Bengaluru Campus', 'Mysuru Ring Rd', 'Wayanad Ghat', 'Kozhikode Home'],
    chatReply: 'Sweet! Two of us are already booked in—2 spots left to lock the Crysta!',
  },
  {
    id: 'ride-pranav-chennai',
    hostName: 'Pranav Deshmukh',
    hostBadge: "Corporate Alumni '20 • Chennai",
    origin: 'Bengaluru',
    destination: 'Chennai',
    via: 'via Hosur, Vellore',
    dateTime: 'Dec 24 • 6:45 AM',
    carModel: 'Tata Nexon EV Max',
    carPlate: 'KA-03-EV-5019',
    vibeTag: '🔋 Silent EV Cruise • Coffee Stop',
    fairShare: 760,
    seatsLeft: 2,
    totalSeats: 3,
    filterTags: ['Same College'],
    howYouKnow: 'Alumni Workplace Network • 2 Mutual Connections • LinkedIn Checked ✓',
    pickupDropOptions: [
      'Silk Board → Koyambedu / Guindy',
      'Electronic City → Vellore Bypass',
    ],
    routeStops: ['Bengaluru Start', 'Hosur Stop', 'Vellore', 'Chennai Home'],
    chatReply: 'Smooth 5.5 hr EV cruise! Happy to pick you up at Silk Board.',
  },
];

export const INCOMING_HOST_REQUESTS = [
  {
    id: 'req-1',
    riderName: 'Sneha Menon',
    riderBadge: "MBA Batch '26 • College Email Checked ✓",
    hometown: 'Kochi (Kerala)',
    note: 'Train ticket still Waitlist-34. Carrying 1 cabin backpack — can board at Electronic City Toll.',
    pickupDrop: 'Electronic City Toll → Edappally Junction',
    status: 'pending',
  },
  {
    id: 'req-2',
    riderName: 'Rohan Kulkarni',
    riderBadge: "Alumni '25 • LinkedIn Checked ✓",
    hometown: 'Hyderabad / Anantapur',
    note: 'Heading home for family celebration; happy to split fuel & tolls equally.',
    pickupDrop: 'Silk Board → Midway / City Drop',
    status: 'pending',
  },
  {
    id: 'req-3',
    riderName: 'Diya Thomas',
    riderBadge: "MBA Batch '26 • Classmate Invite Checked ✓",
    hometown: 'Thrissur (Kerala)',
    note: 'Looking for a verified batchmate car after flights surged to ₹9,800. Travelling light with 1 tote.',
    pickupDrop: 'Electronic City Toll → Mannuthy Bypass',
    status: 'pending',
  },
  {
    id: 'req-4',
    riderName: 'Adithya Subramanian',
    riderBadge: "Alumni '24 • College Email Checked ✓",
    hometown: 'Madurai (Tamil Nadu)',
    note: 'Can meet right at Silk Board junction at 5:30 AM sharp!',
    pickupDrop: 'Silk Board → Mattuthavani',
    status: 'pending',
  },
  {
    id: 'req-5',
    riderName: 'Farhan Ahmed',
    riderBadge: "MBA Batch '25 • College/Invite Checked ✓",
    hometown: 'Kozhikode (Kerala)',
    note: 'Happy to split highway tolls & drive turns if needed!',
    pickupDrop: 'Mysuru Road → Kozhikode Central',
    status: 'pending',
  },
];

export const INITIAL_URGENT_REQUESTS = [
  {
    id: 'urg-1',
    name: 'Meghana Rao',
    badge: "MBA Batch '26 • College/Invite Checked ✓",
    from: 'Bengaluru',
    to: 'Hyderabad',
    reason: 'Train Waitlist (WL-38) — Need ride tonight or tomorrow morning',
    fairShare: 1180,
    offered: false,
  },
  {
    id: 'urg-2',
    name: 'Aravind S.',
    badge: "Alumni '24 • College/Invite Checked ✓",
    from: 'Bengaluru',
    to: 'Madurai',
    reason: 'Last-minute family function — flights ₹8,900',
    fairShare: 1050,
    offered: false,
  },
  {
    id: 'urg-3',
    name: 'Nandini Iyer',
    badge: "MBA Batch '26 • College Email Checked ✓",
    from: 'Bengaluru',
    to: 'Thrissur',
    reason: 'Island Express stuck at WL-21 after chart prep — 1 backpack',
    fairShare: 1080,
    offered: false,
  },
  {
    id: 'urg-4',
    name: 'Siddharth Nair',
    badge: "Alumni '25 • LinkedIn Checked ✓",
    from: 'Chennai',
    to: 'Kochi',
    reason: 'Festive train cancelled last minute — ready at Guindy or Koyambedu',
    fairShare: 1250,
    offered: false,
  },
  {
    id: 'urg-5',
    name: 'Keerthana Reddy',
    badge: "MBA Batch '25 • College/Invite Checked ✓",
    from: 'Hyderabad',
    to: 'Anantapur',
    reason: 'Urgent family ceremony tomorrow morning — can board at Shamshabad',
    fairShare: 700,
    offered: false,
  },
];

export const DPM_STEP_NOTES = {
  1: {
    framework: 'Two-Sided Onboarding & Data Minimization',
    summary:
      'Dual-role switcher activates both seat seekers and car owners in under 10 seconds using low-friction College Email / LinkedIn / Invite Code checks—avoiding heavy Aadhaar drop-offs.',
  },
  2: {
    framework: 'JTBD & Two-Sided Network Effects',
    summary:
      'Solves the core Job-To-Be-Done ("get home safely during peak rush without ₹10k surge fares") while college + hometown filters concentrate supply density and 4-Classmate Cab Splits rescue overflow demand.',
  },
  3: {
    framework: 'Kano Model Delighter & Friction Reduction',
    summary:
      'Surfacing "How You Know Each Other" mutual ties and 1-tap friendly icebreakers turns a stressful stranger ride into a warm campus reunion, collapsing coordination friction.',
  },
  4: {
    framework: 'North Star Metric & Privacy-by-Design',
    summary:
      'Drives our North Star Metric (Verified Safe Trips Completed) with Safe Pay arrival-lock, 4-digit Start Code, WhatsApp Parent Share, and 7-day auto-deleting location (DPDP Act 2023).',
  },
};
