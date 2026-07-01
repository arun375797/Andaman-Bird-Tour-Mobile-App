/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const HOME_CONTENT = {
  "brandName": "Andaman Bird Tour",
  "tagline": "India's Last Birding Frontier",
  "heroSlides": [
    {
      "src": "home/hero/forest-birding.jpg",
      "alt": "Forest birding in the Andaman Islands"
    },
    {
      "src": "home/hero/rainforest-trail.jpg",
      "alt": "Tropical rainforest trail in the Andamans"
    },
    {
      "src": "home/hero/kingfisher.jpg",
      "alt": "Kingfisher perched near water"
    },
    {
      "src": "home/hero/birdwatching.jpg",
      "alt": "Birdwatching in coastal habitat"
    },
    {
      "src": "home/hero/nicobar-pigeon.jpg",
      "alt": "Nicobar pigeon in island forest"
    },
    {
      "src": "home/hero/coastal-birding.jpg",
      "alt": "Coastal birding at sunset in the Andamans"
    }
  ],
  "heroDescription": "Where pristine rainforests meet turquoise waters and 300+ bird species await your discovery. Experience the Andaman Islands with guided nature walks, expert birding, and sustainable island adventures.",
  "stats": [
    {
      "label": "300+ species",
      "description": "See endemic and migratory birds across the islands with expert guides."
    },
    {
      "label": "Eco-friendly tours",
      "description": "Experience nature-first birding that protects habitats and wildlife."
    },
    {
      "label": "Guided photography",
      "description": "Capture stunning bird portraits with curated photo stops."
    }
  ],
  "intro": [
    "Step into a world where emerald rainforests echo with the calls of birds. Led by founder Mr. Arun Singh, Andaman Bird Tour offers an extraordinary gateway to explore the rich avian diversity of the Andaman Islands.",
    "Whether you're a dedicated twitcher chasing lifers, a wildlife photographer seeking perfect light, or a nature lover craving authentic wilderness, we craft experiences that exceed expectations."
  ],
  "expeditionsTitle": "Our expertly crafted expeditions take you deep into lush tropical forests, winding mangrove creeks, and pristine coastal habitats that harbor some of the world's rarest birds.",
  "birdCategories": [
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
  ],
  "howWeWorkTitle": "How We Work",
  "howWeWorkSubtitle": "From first enquiry to final sighting — a seamless birding journey tailored to you.",
  "faqTitle": "Frequently Asked Questions",
  "faqSubtitle": "Planning your Andaman birding trip? Start here.",
  "aboutPreviewTitle": "Meet Arun Singh",
  "aboutPreviewSubtitle": "Island-born birder, conservation advocate, and founder of Andaman Bird Tour."
} as const;

export type HOME_CONTENT = typeof HOME_CONTENT;
