import { TOURS, BIRDS } from '@/data';
import type { WebsiteBird, WebsiteTour } from '@/types/tours';

const tours = TOURS as unknown as WebsiteTour[];
const birds = BIRDS as unknown as WebsiteBird[];

export function getTourBySlug(slug: string): WebsiteTour | undefined {
  return tours.find((tour) => tour.slug === slug);
}

export function getAllTours(): WebsiteTour[] {
  return tours;
}

export function getDayTours(): WebsiteTour[] {
  return tours.filter((tour) => tour.type === 'day-trip');
}

export function getMultiDayTours(): WebsiteTour[] {
  return tours.filter((tour) => tour.type === 'multi-day');
}

export function getBirdBySlug(slug: string): WebsiteBird | undefined {
  return birds.find((bird) => bird.slug === slug);
}

export function getBirdsByCategory(category: WebsiteBird['category']): WebsiteBird[] {
  return birds.filter((bird) => bird.category === category);
}

export function getBirdsByCategoryKey(categoryKey: string): WebsiteBird[] {
  return birds.filter((bird) => bird.categoryKey === categoryKey);
}

export function getAllBirds(): WebsiteBird[] {
  return birds;
}
