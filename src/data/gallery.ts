/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const GALLERY = [
  {
    "src": "home/hero/forest-birding.jpg",
    "alt": "Forest birding in the Andamans"
  },
  {
    "src": "home/hero/rainforest-trail.jpg",
    "alt": "Rainforest trail"
  },
  {
    "src": "home/hero/kingfisher.jpg",
    "alt": "Kingfisher photography"
  },
  {
    "src": "home/hero/birdwatching.jpg",
    "alt": "Coastal birdwatching"
  },
  {
    "src": "home/hero/nicobar-pigeon.jpg",
    "alt": "Nicobar pigeon"
  },
  {
    "src": "home/hero/coastal-birding.jpg",
    "alt": "Coastal birding at sunset"
  },
  {
    "src": "home/gallery/hornbill.jpg",
    "alt": "Birding in Andaman forest"
  },
  {
    "src": "home/gallery/mangrove.jpg",
    "alt": "Mangrove habitat"
  },
  {
    "src": "home/gallery/sunbird.jpg",
    "alt": "Colorful island bird"
  }
] as const;

export type GALLERY = typeof GALLERY;
