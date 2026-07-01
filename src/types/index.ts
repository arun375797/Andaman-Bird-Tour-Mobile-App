export * from './api';

export interface TourSummary {
  id: string;
  slug: string;
  title: string;
  cardTitle: string;
  duration: string;
  location: string;
  image: string;
  isPopular?: boolean;
  highlights?: string[];
}

export interface BirdSummary {
  id: string;
  slug: string;
  name: string;
  scientificName: string;
  category: 'endemic' | 'special' | 'migratory';
  habitat: string;
  image: string;
  bestSeason?: string;
}

export interface GuestReview {
  id: string;
  author: string;
  comment: string;
  rating?: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category?: string;
}

export interface TripReportLink {
  id: string;
  title: string;
  url: string;
  image?: string;
}

export interface EnquiryFormValues {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}
