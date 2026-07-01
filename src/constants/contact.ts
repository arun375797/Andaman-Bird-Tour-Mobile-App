export const CONTACT = {
  name: 'Andaman Bird Tour',
  phone: '+91 9933279100',
  phoneAlt: '+91 99332 42909',
  phoneRaw: '+919933279100',
  phoneAltRaw: '+919933242909',
  whatsappRaw: '919933279100',
  email: 'andamanbirdtour@gmail.com',
  hours: 'Monday - Sunday, 24 x 7 Hrs',
  addressLines: [
    '#3, Arun Market, Dairy Farm Jn',
    'Port Blair – 744103',
    'Andaman & Nicobar Islands, India',
  ],
  address: '#3, Arun Market, Dairy Farm Jn, Port Blair – 744103, Andaman & Nicobar Islands, India',
  map: {
    lat: 11.624,
    lng: 92.727,
    zoom: 10,
    embedUrl:
      'https://maps.google.com/maps?q=Ghummo%20Andaman&t=m&z=10&output=embed&iwloc=near',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Arun%20Market%2C%20Dairy%20Farm%20Jn%2C%20Port%20Blair%20744103%2C%20Andaman%20and%20Nicobar%20Islands',
    openUrl:
      'https://www.google.com/maps/search/?api=1&query=Arun%20Market%2C%20Dairy%20Farm%20Jn%2C%20Port%20Blair%20744103%2C%20Andaman%20and%20Nicobar%20Islands',
  },
  social: {
    instagram: 'https://www.instagram.com/andaman_bird_tour',
    facebook: 'https://www.facebook.com/share/1Bm42deSop/',
    youtube: 'https://m.youtube.com/@andamanbirdtour',
  },
} as const;

export const WHATSAPP_MESSAGE =
  'Hi! I would like to plan an Andaman birding tour. Please share availability, dates, and pricing.';

export const ENQUIRY_FORM = {
  subjectPlaceholder: 'Tour enquiry / dates / permits',
  messagePlaceholder: 'Tell us your travel dates, group size, and target birds...',
  consent:
    'By submitting, you agree to be contacted about your enquiry.',
  successTitle: 'Thanks for contacting us. We usually reply within 24 hours.',
  successNote: 'For urgent queries, please call or WhatsApp us directly.',
} as const;
