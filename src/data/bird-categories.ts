/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const BIRD_CATEGORY_CARDS = [
  {
    "id": "endemic",
    "title": "Endemic Birds",
    "description": "The Andaman & Nicobar Islands shelter 23 endemic birds, from the majestic Wood Pigeon to the elusive Narcondum Hornbill and Nicobar Megapode, each a living testament to evolution's artistry in isolation.",
    "image": "home/birds-of-interest/endemic-wood-pigeon.jpg"
  },
  {
    "id": "special",
    "title": "Non-Endemic Special Birds",
    "description": "Beyond endemics, the islands host rare regional specialties: Nicobar Pigeons in iridescent glory, Ruddy Kingfishers flashing through mangroves, Beach Thick-knees stalking shores, and Pied Imperial Pigeons streaming across turquoise waters at sunset.",
    "image": "home/hero/nicobar-pigeon.jpg"
  },
  {
    "id": "migratory",
    "title": "Migratory Birds",
    "description": "Each winter, the Andamans transform into a vital stopover along the East Asian-Australasian Flyway, welcoming waders, terns, and warblers that journey thousands of kilometers to rest, feed, and refuel in these tropical island havens.",
    "image": "home/birds-of-interest/migratory-waders.jpg"
  }
] as const;

export type BIRD_CATEGORY_CARDS = typeof BIRD_CATEGORY_CARDS;
