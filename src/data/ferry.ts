/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const FERRY = {
  "routes": [
    {
      "id": "pb-havelock",
      "from": "Port Blair",
      "to": "Havelock (Swaraj Dweep)",
      "image": "ferry/pb-havelock.jpg",
      "duration": "1.5 – 2.5 hours",
      "departures": [
        "6:00 AM",
        "9:00 AM",
        "11:30 AM",
        "+2 more daily"
      ],
      "frequency": "5 ferries daily",
      "priceFrom": "₹1,450",
      "priceNote": "per person",
      "popular": true,
      "description": "The most popular island connection — gateway to Havelock's forests, reefs, and coastal birding."
    },
    {
      "id": "havelock-pb",
      "from": "Havelock",
      "to": "Port Blair",
      "image": "ferry/havelock-pb.jpg",
      "duration": "1.5 – 2.5 hours",
      "departures": [
        "8:00 AM",
        "10:00 AM",
        "12:30 PM",
        "+2 more daily"
      ],
      "frequency": "5 ferries daily",
      "priceFrom": "₹1,450",
      "priceNote": "per person",
      "popular": true,
      "description": "Return leg with sunset views — ideal after Havelock birding and photography sessions."
    },
    {
      "id": "havelock-neil",
      "from": "Havelock",
      "to": "Neil Island (Shaheed Dweep)",
      "image": "ferry/havelock-neil.jpg",
      "duration": "1 – 1.5 hours",
      "departures": [
        "8:00 AM",
        "11:00 AM",
        "2:00 PM"
      ],
      "frequency": "3 ferries daily",
      "priceFrom": "₹950",
      "priceNote": "per person",
      "popular": false,
      "description": "Short island-hop across crystal waters — perfect for extending your Andaman itinerary."
    },
    {
      "id": "neil-pb",
      "from": "Neil Island",
      "to": "Port Blair",
      "image": "ferry/neil-pb.jpg",
      "duration": "2 – 3 hours",
      "departures": [
        "10:00 AM",
        "4:00 PM"
      ],
      "frequency": "2 ferries daily",
      "priceFrom": "₹1,350",
      "priceNote": "per person",
      "popular": false,
      "description": "Direct route back to the capital with comfortable seating and baggage allowance."
    }
  ],
  "operators": [
    {
      "name": "Makruzz",
      "tag": "Premium",
      "speed": "32 nautical miles",
      "image": "ferry/operator-makruzz.jpg",
      "highlights": [
        "Fastest catamaran fleet",
        "Theatre-style AC seating",
        "Complimentary meals on deluxe classes"
      ]
    },
    {
      "name": "Nautika Lite",
      "tag": "Premium",
      "speed": "23 knots",
      "image": "ferry/operator-nautika.jpg",
      "highlights": [
        "Fully AC decks",
        "Royal & luxury classes",
        "Comfort-focused journeys"
      ]
    },
    {
      "name": "Green Ocean",
      "tag": "Scenic",
      "speed": "Open-deck option",
      "image": "ferry/operator-green-ocean.jpg",
      "highlights": [
        "Only ferry with open deck",
        "Multiple seating classes",
        "Island-hopping favourite"
      ]
    },
    {
      "name": "ITT Majestic",
      "tag": "High-speed",
      "speed": "30 knots",
      "image": "ferry/operator-itt.jpg",
      "highlights": [
        "Panoramic windows",
        "IMO high-speed certified",
        "Silver & majesty classes"
      ]
    }
  ],
  "tips": [
    "Book ferries at least 2–3 weeks ahead during peak season (October–March).",
    "Arrive at the harbour 45–60 minutes before departure for check-in and security.",
    "Keep a printed or digital copy of your e-ticket and valid photo ID ready.",
    "Morning departures are best for birders — maximises field time on arrival islands.",
    "Motion sickness? Choose larger catamarans and sit mid-ship on lower decks.",
    "We coordinate ferry timings with your birding itinerary when you book a tour with us."
  ],
  "page": {
    "title": "Ferry Booking",
    "subtitle": "Island-hop across the Andamans — compare routes, timings, and operators for seamless travel between Port Blair, Havelock, and Neil Island.",
    "heroImage": "accommodation/ferry-hero.jpg",
    "intro": "Ferry connections are the lifeline of Andaman travel. Below are the most popular routes, typical departure windows, and indicative fares. Contact us to arrange ferry tickets as part of your birding tour.",
    "routesTitle": "Ferry Schedules & Fares",
    "routesNote": "Timings are indicative — confirm exact sailings when booking. Fares shown are starting prices per person.",
    "tipsTitle": "Travel Tips for Birders",
    "highlights": [
      {
        "title": "Secure Booking",
        "description": "We help arrange verified ferry tickets and align sailings with your field schedule."
      },
      {
        "title": "Tour Coordination",
        "description": "Booking a birding tour with us? We align ferry timings with your field schedule for stress-free island travel."
      },
      {
        "title": "Best Prices",
        "description": "Compare Makruzz, Nautika, Green Ocean, and ITT Majestic options when planning your island travel."
      }
    ]
  }
} as const;

export type FERRY = typeof FERRY;
