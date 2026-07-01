/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const TRIP_REPORT_PAGE = {
  "title": "Trip Reports",
  "subtitle": "Field reports from recent birding expeditions",
  "heroImages": [
    "home/hero/rainforest-trail.jpg",
    "home/hero/birdwatching.jpg",
    "home/gallery/hornbill.jpg",
    "home/hero/kingfisher.jpg"
  ],
  "introTitle": "Through our lens: A Journey revisited",
  "intro": "Every expedition leaves a trail of memories — species logged, habitats explored, and stories shared. Browse recent eBird trip reports from guests who birded the Andamans with us."
} as const;

export type TRIP_REPORT_PAGE = typeof TRIP_REPORT_PAGE;
