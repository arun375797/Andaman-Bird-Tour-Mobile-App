/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const CONTACT_PAGE = {
  "heroTitle": "Let's Plan Your Birding Adventure",
  "heroSubtitle": "Whether you're chasing your first lifer or adding to a well-worn list, we're here to help you make the most of every moment in the field.",
  "heroImages": [
    "home/hero/rainforest-trail.jpg",
    "home/hero/birdwatching.jpg",
    "home/hero/forest-birding.jpg"
  ],
  "bookingLabel": "Contact & Booking",
  "bookingTitle": "Plan your Andaman birding trip with a local expert",
  "bookingDesc": "Tell us your travel dates, group size, and target birds for a tailored response.",
  "benefits": [
    "Personalized itineraries based on your target species list",
    "Permit support for protected forests and remote islands",
    "Clear guidance on dates, pricing, and tour availability"
  ],
  "supportFeatures": [
    {
      "icon": "headset-outline",
      "title": "Local expert advice",
      "description": "English and Hindi guidance from island-born guides."
    },
    {
      "icon": "map-outline",
      "title": "Custom itineraries",
      "description": "Day trips, 5-day, 7-day, and Nicobar expeditions."
    }
  ],
  "speakLabel": "Speak with us",
  "speakTitle": "Fast support for birding plans, permits, and group tours",
  "speakDesc": "Share your dates, target birds, and group size for a better quote.",
  "mapTitle": "Find us on the map",
  "mapDesc": "We are based at Arun Market, Dairy Farm Junction — a short drive from Port Blair airport.",
  "responseNote": "We usually reply within 24 hours on weekdays."
} as const;

export type CONTACT_PAGE = typeof CONTACT_PAGE;
