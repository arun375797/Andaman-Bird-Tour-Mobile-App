/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const TRIP_REPORTS = [
  {
    "id": "TR-01",
    "name": "Mr. Ralph David",
    "title": "South Andaman Birding Tour",
    "url": "https://ebird.org/tripreport/478480",
    "image": "trip-reports/ralph.jpg",
    "description": "A guided South Andaman birding expedition with Mr. Ralph David, covering prime forest, wetland, and coastal habitats around Port Blair. The full eBird trip report documents daily checklists, notable sightings, and the complete species list from this journey."
  },
  {
    "id": "TR-02",
    "name": "Mr. Jason Rhodney",
    "title": "Andaman Islands Birding Tour",
    "url": "https://ebird.org/tripreport/436753",
    "image": "trip-reports/jason.jpg",
    "description": "Mr. Jason Rhodney's Andaman birding tour explored multiple habitats across South Andaman with focused sessions for endemics, residents, and migrants. Review the detailed eBird trip report for species records and field notes from each birding day."
  },
  {
    "id": "TR-03",
    "name": "Mr. Kaajal Das Gupta",
    "title": "Target-List South Andaman Birding Tour",
    "url": "https://ebird.org/tripreport/429378",
    "image": "trip-reports/kaajal.jpg",
    "description": "It was a first birding trip with Mr. Arun Singh in the Andaman Islands. A target-bird list was shared in advance and the itinerary was planned accordingly. Mr. Arun's local knowledge of flora, fauna, and island culture shaped a rewarding birding experience across key South Andaman sites."
  },
  {
    "id": "TR-04",
    "name": "Bird Watching Asia (Malaysian Group)",
    "title": "Group Birding Expedition",
    "url": "https://ebird.org/tripreport/347611",
    "image": "trip-reports/malaysia.png",
    "description": "A productive group birding tour with Bird Watching Asia from Malaysia, covering South Andaman's diverse habitats. The eBird trip report captures the group's combined checklist, shared sightings, and highlights from this collaborative expedition."
  }
] as const;

export type TRIP_REPORTS = typeof TRIP_REPORTS;
