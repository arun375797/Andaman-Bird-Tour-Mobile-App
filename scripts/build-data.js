const fs = require('fs');
const path = require('path');

const js = fs.readFileSync('website-bundle.js', 'utf8');
const outDir = path.join('src', 'data');
fs.mkdirSync(outDir, { recursive: true });

function extractArray(varName, endMarker, uniqueHint) {
  let start;
  if (uniqueHint) {
    const hintIdx = js.indexOf(uniqueHint);
    if (hintIdx >= 0) {
      start = js.lastIndexOf(`${varName}=`, hintIdx);
    }
  }
  if (start === undefined || start < 0) {
    start = js.indexOf(`${varName}=`);
  }
  if (start < 0) return null;
  const from = js.indexOf('[', start);
  let depth = 0;
  const markerEnd = endMarker ? js.indexOf(endMarker, from) : -1;
  const limit = markerEnd >= 0 ? markerEnd + endMarker.length : js.length;
  for (let i = from; i < limit; i++) {
    if (js[i] === '[') depth++;
    else if (js[i] === ']') {
      depth--;
      if (depth === 0) return js.slice(from, i + 1);
    }
  }
  return null;
}

function extractObject(varName) {
  const marker = `${varName}=`;
  const start = js.indexOf(marker);
  if (start < 0) return null;
  const from = js.indexOf('{', start);
  let depth = 0;
  for (let i = from; i < js.length; i++) {
    if (js[i] === '{') depth++;
    else if (js[i] === '}') {
      depth--;
      if (depth === 0) return js.slice(from, i + 1);
    }
  }
  return null;
}

function normalizeJsObjectLiteral(raw) {
  return raw
    .replace(/:!0/g, ':true')
    .replace(/:!1/g, ':false')
    .replace(/\b!0\b/g, 'true')
    .replace(/\b!1\b/g, 'false')
    .replace(/\bundefined\b/g, 'null')
    .replace(/\bA\(`([^`]+)`\)/g, '"$1"')
    .replace(/\bF\(`([^`]+)`\)/g, '"$1"')
    .replace(/\bj\(`([^`]+)`\)/g, '"$1"')
    .replace(/\bj\("([^"]+)"\)/g, '"$1"')
    .replace(/\bT\(`([^`]+)`\)/g, '"$1"')
    .replace(/`((?:\\.|[^`\\])*)`/g, (_, c) => JSON.stringify(c))
    .replace(/(\{|,)([a-zA-Z_$][\w$]*):/g, '$1"$2":')
    .replace(/,\s*]/g, ']')
    .replace(/,\s*}/g, '}');
}

function parseJson(raw) {
  return JSON.parse(normalizeJsObjectLiteral(raw));
}

function slugifyName(name) {
  return name
    .toLowerCase()
    .replace(/['()]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function parseBirdCategory(varName, category, uniqueHint) {
  const raw = extractArray(varName, null, uniqueHint);
  if (!raw) return [];
  const items = [];
  const regex = /O\(`([^`]+)`,\{([\s\S]*?)\}\)/g;
  let match;
  while ((match = regex.exec(raw))) {
    const body = `{${match[2]}}`;
    try {
      const obj = parseJson(body);
      const slug = slugifyName(obj.name);
      items.push({
        slug,
        category,
        categoryKey: match[1],
        name: obj.name,
        scientificName: obj.scientificName,
        iucnStatus: obj.iucnStatus,
        size: obj.size,
        habitat: obj.habitat,
        whereToSee: obj.whereToSee,
        identification: obj.identification,
        behaviour: obj.behaviour,
        bestSeason: obj.bestSeason,
        description: obj.description,
        image: `birds/${slug}.jpg`,
      });
    } catch {
      // skip malformed entries
    }
  }
  return items;
}

function mapDayTour(t) {
  return {
    id: t.id,
    slug: t.path.replace(/^\//, ''),
    path: t.path,
    type: 'day-trip',
    cardTitle: t.cardTitle,
    title: t.title,
    heading: t.heading,
    subtitle: t.subtitle,
    startTime: t.startTime,
    endTime: t.endTime,
    location: t.location,
    image: t.image,
    heroImage: t.heroImage,
    intro: t.intro,
    description: t.description,
    stats: t.stats ?? [],
    tags: t.tags ?? [],
    badge: t.badge,
    duration: t.duration,
  };
}

function mapMultiDayCard(t) {
  return {
    slug: t.path.replace(/^\//, ''),
    path: t.path,
    type: 'multi-day',
    title: t.title,
    subtitle: t.subtitle,
    image: t.image,
    heroImage: t.heroImage,
    badge: t.badge,
    duration: t.duration,
    tags: t.tags ?? [],
    stats: t.stats ?? [],
  };
}

function mapMultiDayDetail(obj, path) {
  return {
    slug: path.replace(/^\//, ''),
    path,
    type: 'multi-day',
    title: obj.title,
    heading: obj.heading,
    subtitle: obj.subtitle,
    image: obj.image,
    heroImage: obj.heroImage,
    intro: obj.intro,
    stats: obj.stats ?? [],
    gallery: obj.gallery ?? [],
    targetSpecies: obj.targetSpecies ?? [],
    itinerary: obj.itinerary ?? [],
  };
}

const dayTours = parseJson(extractArray('De', '],ke=[')).map(mapDayTour);
const multiDayCards = parseJson(extractArray('Oe', '],ke=[')).map(mapMultiDayCard);

const multiDayDetails = {
  '/05-nights-south-andaman-bird-tour': mapMultiDayDetail(
    parseJson(extractObject('Be')),
    '/05-nights-south-andaman-bird-tour',
  ),
  '/07-nights-little-and-south-andaman-bird-tour': mapMultiDayDetail(
    parseJson(extractObject('Ve')),
    '/07-nights-little-and-south-andaman-bird-tour',
  ),
  '/great-nicobar-bird-tour': mapMultiDayDetail(
    parseJson(extractObject('He')),
    '/great-nicobar-bird-tour',
  ),
};

const tours = [
  ...dayTours,
  ...multiDayCards.map((card) => ({
    ...card,
    ...(multiDayDetails[card.path] ?? {}),
  })),
];

const birds = [
  ...parseBirdCategory('fe', 'endemic', 'Andaman Wood Pigeon'),
  ...parseBirdCategory('pe', 'endemic', 'Nicobar Megapode'),
  ...parseBirdCategory('me', 'special', 'Pacific Swallow'),
  ...parseBirdCategory('he', 'migratory', 'Long Toed Stint'),
];

const reviews = parseJson(extractArray('N', '],Ae=['));
const faq = parseJson(extractArray('Ae', '],je=['));
const howWeWork = parseJson(extractArray('ke', '],N=['));
const gallery = parseJson(
  extractArray('ze', '],Be={', 'Forest birding in the Andamans'),
);

const birdCategoryCards = parseJson(
  extractArray('je', '],Me={', 'Endemic Birds'),
).map((card, index) => ({
  id: ['endemic', 'special', 'migratory'][index] ?? `category-${index}`,
  title: card.title,
  description: card.description,
  image: card.image,
}));

const tripReports = parseJson(extractArray('Ne', '],je=[', 'TR-01'));

const accommodation = parseJson(extractArray('Je', '],Ye=[', 'sea-lounge'));

const ferryRoutes = parseJson(extractArray('Xe', '],Ze=[', 'pb-havelock'));
const ferryOperators = parseJson(extractArray('Ye', '],Xe=[', 'Makruzz'));
const ferryTips = parseJson(extractArray('Ze', '],Qe=[', 'Book ferries at least'));

const aboutContent = {
  title: 'About Us',
  subtitle: 'Meet Arun Singh and the team behind Andaman Bird Tour — island-born experts guiding birders since 2013.',
  heroImages: parseJson(extractArray('Ie', '],Le=[', 'forest-birding.jpg')),
  meetGuideLabel: 'Meet Your Guide',
  meetGuideTitle: 'Arun Singh — Your Island Birder',
  meetGuideDesc:
    'Team Andaman Bird Tour is led by founder Arun Singh and local experts trained on the islands—combining deep field knowledge with genuine conservation commitment.',
  founderRole: 'Founder & Lead Birder',
  founderSubtitle: 'Born in the Andamans. Guiding birders since 2013.',
  founderImage: 'about/arun-singh.jpg',
  founderVideo: '/videos/arun-singh-intro.mp4',
  stats: [
    { value: '2013', label: 'In tourism' },
    { value: '2016', label: 'Certified birder' },
    { value: 'Local', label: 'Island-born expert' },
  ],
  bio: [
    'Arun Singh, founder of Andaman Bird Tour, embodies the spirit of the islands he calls home. Born and raised amidst the unique biodiversity of the Andamans, his journey into travel and birding was an organic extension of his family\'s deep island roots.',
    'His professional path began in 2013 when he entered the Andaman tourism industry, quickly distinguishing himself through an authentic understanding of the islands\' hidden corners. In 2016, he completed the rigorous Bird Watchers Training program conducted by the Department of Forests, marking his formal evolution into a birder, bird educator, and professional guide.',
    'Arun spearheaded the foundation of the islands\' first bird watchers group and has led bird surveys, bird walks, and awareness events across the region. His approach blends local knowledge, conservation, and hospitality to make every tour both memorable and meaningful.',
    'His dedication to conservation finds its most passionate expression in the "Udhne Do Humein" initiative, which Arun leads with unwavering conviction. Translating to "Let Us Fly," this campaign protects vulnerable bird populations through advocacy, education, and community engagement.',
    'For Arun, every tour is an opportunity to convert visitors into conservation allies, ensuring the islands\' extraordinary birds continue to soar for generations to come.',
  ],
  mission:
    'To provide immersive, sustainable, and educational birdwatching experiences in the Andaman Islands, fostering a deep appreciation for the region\'s unique avian biodiversity while supporting local communities and conservation efforts.',
  vision:
    'To become the leading bird watcher tour company in the Andaman Islands, inspiring global awareness and conservation of bird species through responsible tourism, exceptional guided experiences, and community engagement.',
};

const tripReportPage = {
  title: 'Trip Reports',
  subtitle: 'Field reports from recent birding expeditions',
  heroImages: parseJson(extractArray('Pe', '],Fe=[', 'rainforest-trail.jpg')),
  introTitle: 'Through our lens: A Journey revisited',
  intro:
    'Every expedition leaves a trail of memories — species logged, habitats explored, and stories shared. Browse recent eBird trip reports from guests who birded the Andamans with us.',
};

const accommodationPage = {
  title: 'Accommodation',
  subtitle: 'Comfortable base camps handpicked for birders — rest well, recharge gear, and be ready for dawn on the trails.',
  heroImage: 'accommodation/hero.webp',
  intro: [
    'A successful birding expedition requires more than expert guiding on the trails — it needs a reliable place to rest, recharge, and prepare your gear for the next session. For our multi-island tours, we have carefully handpicked accommodations that balance comfort with field efficiency.',
    'Whether you are winding down from an intense rainforest trek or sorting through your day\'s photographs, our selected base camps provide clean spaces, modern essentials, and seamless hospitality right near the islands\' most productive birding habitats.',
  ],
  includedNote:
    'Accommodation at Sea Lounge and Hotel Sea Breeze is arranged as part of our multi-island itineraries. Contact us to confirm room availability for your travel dates.',
};

const ferryPage = {
  title: 'Ferry Booking',
  subtitle:
    'Island-hop across the Andamans — compare routes, timings, and operators for seamless travel between Port Blair, Havelock, and Neil Island.',
  heroImage: 'accommodation/ferry-hero.jpg',
  intro:
    'Ferry connections are the lifeline of Andaman travel. Below are the most popular routes, typical departure windows, and indicative fares. Contact us to arrange ferry tickets as part of your birding tour.',
  routesTitle: 'Ferry Schedules & Fares',
  routesNote:
    'Timings are indicative — confirm exact sailings when booking. Fares shown are starting prices per person.',
  tipsTitle: 'Travel Tips for Birders',
  highlights: [
    {
      title: 'Secure Booking',
      description: 'We help arrange verified ferry tickets and align sailings with your field schedule.',
    },
    {
      title: 'Tour Coordination',
      description:
        'Booking a birding tour with us? We align ferry timings with your field schedule for stress-free island travel.',
    },
    {
      title: 'Best Prices',
      description: 'Compare Makruzz, Nautika, Green Ocean, and ITT Majestic options when planning your island travel.',
    },
  ],
};

const legalPages = {
  companyTerms: {
    title: 'Company Terms',
    paragraphs: [
      'Andaman Bird Tour operates guided birdwatching and nature tourism services in the Andaman & Nicobar Islands. By booking a tour with us, you agree to follow all forest department rules, permit conditions, and guide instructions during field sessions.',
      'Bookings are confirmed upon receipt of advance payment. Cancellation and rescheduling policies vary by tour type and will be communicated at the time of booking. We reserve the right to modify itineraries due to weather, permit restrictions, or safety concerns.',
      'Participants must disclose any health conditions that may affect their ability to participate in field activities. Andaman Bird Tour is not liable for personal injury or loss of personal belongings during tours.',
    ],
  },
  paymentMethods: {
    title: 'Payment Methods',
    paragraphs: [
      'Andaman Bird Tour accepts the following payment methods for tour bookings:',
    ],
    list: ['Bank transfer (NEFT/IMPS/UPI)', 'UPI payments', 'Cash payment at our office in Port Blair'],
    footer: [
      'An advance deposit is required to confirm your booking. The remaining balance is due before or at the start of your tour as agreed during booking. Payment details and account information will be shared upon enquiry.',
      'All prices are quoted in Indian Rupees (INR) unless otherwise specified. International guests may inquire about payment options during the booking process.',
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    paragraphs: [
      'The information on this website is provided for general informational purposes about birdwatching tours in the Andaman & Nicobar Islands. While we strive to ensure accuracy, bird sightings, weather conditions, and access to certain locations cannot be guaranteed.',
      'Wildlife photography and birdwatching involve inherent risks including uneven terrain, insect bites, and exposure to natural elements. Participants join tours at their own risk and are advised to carry appropriate insurance.',
      'Images on this website may include photographs of birds and landscapes from the Andaman Islands. Species availability varies by season. Permit requirements apply for certain islands and restricted areas.',
      'External links (such as eBird trip reports) are provided for reference and are not maintained by Andaman Bird Tour.',
    ],
  },
};

const targetBirdSections = parseJson(extractObject('Me'));

const homeContent = {
  brandName: 'Andaman Bird Tour',
  tagline: "India's Last Birding Frontier",
  heroSlides: [
    { src: 'home/hero/forest-birding.jpg', alt: 'Forest birding in the Andaman Islands' },
    { src: 'home/hero/rainforest-trail.jpg', alt: 'Tropical rainforest trail in the Andamans' },
    { src: 'home/hero/kingfisher.jpg', alt: 'Kingfisher perched near water' },
    { src: 'home/hero/birdwatching.jpg', alt: 'Birdwatching in coastal habitat' },
    { src: 'home/hero/nicobar-pigeon.jpg', alt: 'Nicobar pigeon in island forest' },
    { src: 'home/hero/coastal-birding.jpg', alt: 'Coastal birding at sunset in the Andamans' },
  ],
  heroDescription:
    'Where pristine rainforests meet turquoise waters and 300+ bird species await your discovery. Experience the Andaman Islands with guided nature walks, expert birding, and sustainable island adventures.',
  stats: [
    { label: '300+ species', description: 'See endemic and migratory birds across the islands with expert guides.' },
    { label: 'Eco-friendly tours', description: 'Experience nature-first birding that protects habitats and wildlife.' },
    { label: 'Guided photography', description: 'Capture stunning bird portraits with curated photo stops.' },
  ],
  intro: [
    'Step into a world where emerald rainforests echo with the calls of birds. Led by founder Mr. Arun Singh, Andaman Bird Tour offers an extraordinary gateway to explore the rich avian diversity of the Andaman Islands.',
    "Whether you're a dedicated twitcher chasing lifers, a wildlife photographer seeking perfect light, or a nature lover craving authentic wilderness, we craft experiences that exceed expectations.",
  ],
  expeditionsTitle:
    "Our expertly crafted expeditions take you deep into lush tropical forests, winding mangrove creeks, and pristine coastal habitats that harbor some of the world's rarest birds.",
  birdCategories: birdCategoryCards,
  howWeWorkTitle: 'How We Work',
  howWeWorkSubtitle: 'From first enquiry to final sighting — a seamless birding journey tailored to you.',
  faqTitle: 'Frequently Asked Questions',
  faqSubtitle: 'Planning your Andaman birding trip? Start here.',
  aboutPreviewTitle: 'Meet Arun Singh',
  aboutPreviewSubtitle: 'Island-born birder, conservation advocate, and founder of Andaman Bird Tour.',
};

const expeditionSlides = [
  { src: 'home/hero/birdwatching.jpg', alt: 'Guide with guests birding in the field' },
  { src: 'about/arun-singh.jpg', alt: 'Mr. Arun Singh — founder & lead birder' },
  { src: 'trip-reports/ralph.jpg', alt: 'Mr. Ralph David on a South Andaman birding tour' },
  { src: 'trip-reports/jason.jpg', alt: 'Mr. Jason Rhodney on an Andaman birding expedition' },
  { src: 'trip-reports/kaajal.jpg', alt: 'Mr. Kaajal Das Gupta with Mr. Arun Singh' },
  { src: 'trip-reports/malaysia.png', alt: 'Bird Watching Asia group on a guided tour' },
  { src: 'tours/5-nights-hero.jpeg', alt: 'Guests on a multi-day South Andaman birding tour' },
  { src: 'tours/full-day-hero.jpeg', alt: 'Full-day wetland birding with expert guide' },
  { src: 'home/hero/forest-birding.jpg', alt: 'Forest birding in the Andamans' },
  { src: 'home/hero/kingfisher.jpg', alt: 'Kingfisher photography in the field' },
  { src: 'home/gallery/hornbill.jpg', alt: 'Andaman hornbill in pristine habitat' },
  { src: 'home/hero/coastal-birding.jpg', alt: 'Coastal birding at sunset' },
];

const contactPage = {
  heroTitle: "Let's Plan Your Birding Adventure",
  heroSubtitle:
    "Whether you're chasing your first lifer or adding to a well-worn list, we're here to help you make the most of every moment in the field.",
  heroImages: [
    'home/hero/rainforest-trail.jpg',
    'home/hero/birdwatching.jpg',
    'home/hero/forest-birding.jpg',
  ],
  bookingLabel: 'Contact & Booking',
  bookingTitle: 'Plan your Andaman birding trip with a local expert',
  bookingDesc: 'Tell us your travel dates, group size, and target birds for a tailored response.',
  benefits: [
    'Personalized itineraries based on your target species list',
    'Permit support for protected forests and remote islands',
    'Clear guidance on dates, pricing, and tour availability',
  ],
  supportFeatures: [
    {
      icon: 'headset-outline',
      title: 'Local expert advice',
      description: 'English and Hindi guidance from island-born guides.',
    },
    {
      icon: 'map-outline',
      title: 'Custom itineraries',
      description: 'Day trips, 5-day, 7-day, and Nicobar expeditions.',
    },
  ],
  speakLabel: 'Speak with us',
  speakTitle: 'Fast support for birding plans, permits, and group tours',
  speakDesc: 'Share your dates, target birds, and group size for a better quote.',
  mapTitle: 'Find us on the map',
  mapDesc:
    'We are based at Arun Market, Dairy Farm Junction — a short drive from Port Blair airport.',
  responseNote: 'We usually reply within 24 hours on weekdays.',
};

function writeTs(name, exportName, data) {
  const content = `/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */\n\nexport const ${exportName} = ${JSON.stringify(data, null, 2)} as const;\n\nexport type ${exportName.charAt(0).toUpperCase()}${exportName.slice(1)} = typeof ${exportName};\n`;
  fs.writeFileSync(path.join(outDir, `${name}.ts`), content);
}

writeTs('tours', 'TOURS', tours);
writeTs('birds', 'BIRDS', birds);
writeTs('reviews', 'REVIEWS', reviews);
writeTs('faq', 'FAQ', faq);
writeTs('how-we-work', 'HOW_WE_WORK', howWeWork);
writeTs('gallery', 'GALLERY', gallery);
writeTs('expedition-slides', 'EXPEDITION_SLIDES', expeditionSlides);
writeTs('target-birds', 'TARGET_BIRDS', {
  pageTitle: 'The Birds of Andaman',
  pageSubtitle:
    'The Andaman Islands are a living aviary, a sanctuary where ancient forests echo with calls found nowhere else on Earth.',
  pageIntro:
    'Here, isolation has worked its evolutionary magic, creating a birding destination unlike any other.',
  featuredTitle: 'Featured Andaman Birds',
  featuredDescription:
    'The avifauna of the Andaman & Nicobar Islands represents one of India\'s most distinctive birding destinations, where ancient endemics, regional specialties, and far-flung migrants converge across lush archipelagic landscapes.',
  categoryImages: targetBirdSections,
  sections: [
    {
      id: 'endemic-andaman',
      label: 'Endemic Birds',
      title: 'Andaman Islands',
      subtitle: 'Found Only Here',
      description:
        'These are the crown jewels of Andaman birding, species that evolved in these islands over millennia and exist exclusively within this archipelago.',
      image: targetBirdSections.endemic,
    },
    {
      id: 'endemic-nicobar',
      label: 'Endemic Birds',
      title: 'Nicobar Islands',
      subtitle: 'Remote archipelago endemics',
      description:
        'Nicobar endemics require permitted access to outlying islands — we arrange logistics for Great Nicobar and specialist tours.',
      image: targetBirdSections.endemic,
    },
    {
      id: 'resident',
      label: 'Resident Birds',
      title: 'Rare in Mainland India',
      subtitle: 'Regional specialties',
      description:
        'While the Andaman Islands are celebrated for their endemic species, they harbor another secret — resident birds that, though familiar here, are exceptionally rare or entirely absent across mainland India.',
      image: targetBirdSections.resident,
    },
    {
      id: 'migratory',
      label: 'Migratory Birds',
      title: 'Winter Visitors',
      subtitle: 'Flyway stopover species',
      description:
        'Each winter, the islands transform into a sanctuary for extraordinary winged voyagers arriving from Arctic tundras, Siberian forests, and distant oceanic realms to find refuge in tropical warmth.',
      image: targetBirdSections.migratory,
    },
  ],
});
writeTs('home', 'HOME_CONTENT', homeContent);
writeTs('bird-categories', 'BIRD_CATEGORY_CARDS', birdCategoryCards);
writeTs('trip-reports', 'TRIP_REPORTS', tripReports);
writeTs('trip-report-page', 'TRIP_REPORT_PAGE', tripReportPage);
writeTs('accommodation', 'ACCOMMODATION', accommodation);
writeTs('accommodation-page', 'ACCOMMODATION_PAGE', accommodationPage);
writeTs('ferry', 'FERRY', { routes: ferryRoutes, operators: ferryOperators, tips: ferryTips, page: ferryPage });
writeTs('about', 'ABOUT', aboutContent);
writeTs('contact-page', 'CONTACT_PAGE', contactPage);
writeTs('legal', 'LEGAL_PAGES', legalPages);

console.log({
  tours: tours.length,
  birds: birds.length,
  reviews: reviews.length,
  faq: faq.length,
  gallery: gallery.length,
  tripReports: tripReports.length,
  accommodation: accommodation.length,
  ferryRoutes: ferryRoutes.length,
  birdSlugsUnique: new Set(birds.map((b) => b.slug)).size,
});
