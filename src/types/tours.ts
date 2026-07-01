export interface TourStat {
  icon: string;
  label: string;
  value: string;
}

export interface WebsiteTour {
  id?: string;
  slug: string;
  path: string;
  type: 'day-trip' | 'multi-day';
  cardTitle?: string;
  title?: string;
  heading?: string;
  subtitle?: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  image: string;
  heroImage?: string;
  intro?: string;
  description?: string;
  badge?: string;
  duration?: string;
  tags?: readonly string[];
  stats?: readonly TourStat[];
}

export interface WebsiteBird {
  slug: string;
  category: 'endemic' | 'special' | 'migratory';
  categoryKey?: string;
  name: string;
  scientificName: string;
  iucnStatus?: string;
  size?: string;
  habitat?: string;
  whereToSee?: string;
  identification?: string;
  behaviour?: string;
  bestSeason?: string;
  description?: string;
  image: string;
}
