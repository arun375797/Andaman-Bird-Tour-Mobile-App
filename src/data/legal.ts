/* Auto-synced from https://www.andamantour.xyz/ — run: node scripts/build-data.js */

export const LEGAL_PAGES = {
  "companyTerms": {
    "title": "Company Terms",
    "paragraphs": [
      "Andaman Bird Tour operates guided birdwatching and nature tourism services in the Andaman & Nicobar Islands. By booking a tour with us, you agree to follow all forest department rules, permit conditions, and guide instructions during field sessions.",
      "Bookings are confirmed upon receipt of advance payment. Cancellation and rescheduling policies vary by tour type and will be communicated at the time of booking. We reserve the right to modify itineraries due to weather, permit restrictions, or safety concerns.",
      "Participants must disclose any health conditions that may affect their ability to participate in field activities. Andaman Bird Tour is not liable for personal injury or loss of personal belongings during tours."
    ]
  },
  "paymentMethods": {
    "title": "Payment Methods",
    "paragraphs": [
      "Andaman Bird Tour accepts the following payment methods for tour bookings:"
    ],
    "list": [
      "Bank transfer (NEFT/IMPS/UPI)",
      "UPI payments",
      "Cash payment at our office in Port Blair"
    ],
    "footer": [
      "An advance deposit is required to confirm your booking. The remaining balance is due before or at the start of your tour as agreed during booking. Payment details and account information will be shared upon enquiry.",
      "All prices are quoted in Indian Rupees (INR) unless otherwise specified. International guests may inquire about payment options during the booking process."
    ]
  },
  "disclaimer": {
    "title": "Disclaimer",
    "paragraphs": [
      "The information on this website is provided for general informational purposes about birdwatching tours in the Andaman & Nicobar Islands. While we strive to ensure accuracy, bird sightings, weather conditions, and access to certain locations cannot be guaranteed.",
      "Wildlife photography and birdwatching involve inherent risks including uneven terrain, insect bites, and exposure to natural elements. Participants join tours at their own risk and are advised to carry appropriate insurance.",
      "Images on this website may include photographs of birds and landscapes from the Andaman Islands. Species availability varies by season. Permit requirements apply for certain islands and restricted areas.",
      "External links (such as eBird trip reports) are provided for reference and are not maintained by Andaman Bird Tour."
    ]
  }
} as const;

export type LEGAL_PAGES = typeof LEGAL_PAGES;
