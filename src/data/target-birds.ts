/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const TARGET_BIRDS = {
  "pageTitle": "The Birds of Andaman",
  "pageSubtitle": "The Andaman Islands are a living aviary, a sanctuary where ancient forests echo with calls found nowhere else on Earth.",
  "pageIntro": "Here, isolation has worked its evolutionary magic, creating a birding destination unlike any other.",
  "featuredTitle": "Featured Andaman Birds",
  "featuredDescription": "The avifauna of the Andaman & Nicobar Islands represents one of India's most distinctive birding destinations, where ancient endemics, regional specialties, and far-flung migrants converge across lush archipelagic landscapes.",
  "categoryImages": {
    "endemic": "home/birds-of-interest/endemic-wood-pigeon.jpg",
    "resident": "home/birds-of-interest/resident-reef-heron.jpg",
    "migratory": "home/birds-of-interest/migratory-waders.jpg"
  },
  "sections": [
    {
      "id": "endemic-andaman",
      "label": "Endemic Birds",
      "title": "Andaman Islands",
      "subtitle": "Found Only Here",
      "description": "These are the crown jewels of Andaman birding, species that evolved in these islands over millennia and exist exclusively within this archipelago.",
      "image": "home/birds-of-interest/endemic-wood-pigeon.jpg"
    },
    {
      "id": "endemic-nicobar",
      "label": "Endemic Birds",
      "title": "Nicobar Islands",
      "subtitle": "Remote archipelago endemics",
      "description": "Nicobar endemics require permitted access to outlying islands — we arrange logistics for Great Nicobar and specialist tours.",
      "image": "home/birds-of-interest/endemic-wood-pigeon.jpg"
    },
    {
      "id": "resident",
      "label": "Resident Birds",
      "title": "Rare in Mainland India",
      "subtitle": "Regional specialties",
      "description": "While the Andaman Islands are celebrated for their endemic species, they harbor another secret — resident birds that, though familiar here, are exceptionally rare or entirely absent across mainland India.",
      "image": "home/birds-of-interest/resident-reef-heron.jpg"
    },
    {
      "id": "migratory",
      "label": "Migratory Birds",
      "title": "Winter Visitors",
      "subtitle": "Flyway stopover species",
      "description": "Each winter, the islands transform into a sanctuary for extraordinary winged voyagers arriving from Arctic tundras, Siberian forests, and distant oceanic realms to find refuge in tropical warmth.",
      "image": "home/birds-of-interest/migratory-waders.jpg"
    }
  ]
} as const;

export type TARGET_BIRDS = typeof TARGET_BIRDS;
