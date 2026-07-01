/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const ACCOMMODATION = [
  {
    "id": "sea-lounge",
    "name": "Sea Lounge",
    "location": "Port Blair",
    "tagline": "Premium base camp for South Andaman birding",
    "description": "Nestled comfortably in the capital city, Sea Lounge offers premium AC Deluxe Room accommodation designed to be the perfect base camp for traveling birdwatchers and photographers. After an intense day on the trails, this property provides a clean, relaxing environment to unwind, download your photos, and recharge.",
    "extendedDescription": "Featuring modern amenities, warm hospitality, and a highly accessible location, Sea Lounge ensures your transitions between early morning field sessions and overnight island journeys are seamless, comfortable, and completely hassle-free.",
    "roomType": "AC Deluxe Room",
    "images": [
      "accommodation/sea-lounge-1.webp",
      "accommodation/sea-lounge-2.webp",
      "accommodation/sea-lounge-3.webp",
      "accommodation/sea-lounge-4.webp"
    ],
    "amenities": [
      "Air-conditioned deluxe rooms",
      "Central Port Blair location",
      "Easy access to harbour & birding sites",
      "Photo editing & gear prep space",
      "Warm hospitality for early departures",
      "Ideal pre- & post-tour rest base"
    ],
    "idealFor": [
      "5 & 7-night South Andaman tours",
      "Day trips from Port Blair",
      "Pre-tour arrival nights"
    ]
  },
  {
    "id": "sea-breeze",
    "name": "Hotel Sea Breeze",
    "location": "Little Andaman",
    "tagline": "Wilderness outpost on a remote birding island",
    "description": "Conveniently located on the rugged, remote island of Little Andaman, Hotel Sea Breeze serves as your reliable wilderness outpost. Providing clean, comfortable accommodation right near the island's pristine habitats, this property is carefully selected to offer a restful environment between intensive tracking sessions.",
    "extendedDescription": "Equipped with essential amenities to help you unwind and recharge after a full day of looking for regional specialties like Nicobar Pigeon and Beach Thick-knee, Hotel Sea Breeze ensures a smooth, hospitable, and hassle-free stay in one of the most secluded and biodiverse corners of the archipelago.",
    "roomType": "Comfortable island rooms",
    "images": [
      "accommodation/sea-breeze-1.webp",
      "accommodation/sea-breeze-2.webp",
      "accommodation/sea-breeze-3.webp",
      "accommodation/sea-breeze-4.webp"
    ],
    "amenities": [
      "Comfortable rooms near forest & coast",
      "Rest base between full-day birding",
      "Proximity to Little Andaman habitats",
      "Essential amenities for remote island stay",
      "Hassle-free check-in for tour guests",
      "Perfect for Nicobar Pigeon expeditions"
    ],
    "idealFor": [
      "7-night Little & South Andaman tour",
      "Nicobar Pigeon & Thick-knee targets",
      "Multi-day island hopping"
    ]
  }
] as const;

export type ACCOMMODATION = typeof ACCOMMODATION;
