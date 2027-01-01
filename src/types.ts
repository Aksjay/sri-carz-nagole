export type CarCategory =
  | 'Hatchback'
  | 'SUV'
  | 'MPV'
  | 'Sedan'
  | 'EV'
  | 'Luxury';

export type FuelType = 'Petrol' | 'Diesel' | 'Electric' | 'CNG';
export type Transmission = 'Manual' | 'Automatic';

export interface CarListing {
  id: string;
  brand: string;
  model: string;
  variant: string;
  year: number;
  priceLakhs: number;
  priceSource: 'instagram' | 'channel' | 'indicative';
  priceNote?: string;
  reelUrl?: string;
  kmDriven: number;
  fuel: FuelType;
  transmission: Transmission;
  ownership: string;
  registration: string;
  color: string;
  seats: number;
  category: CarCategory;
  image: string;
  badge?: string;
  highlights: string[];
  inspectionPoints: string[];
  summary: string;
  inStockNote?: string;
}

export interface InstagramDrop {
  dateLabel: string;
  car: string;
  priceLabel: string;
  priceNote: string;
  specs: string;
  reelUrl: string;
  whatsappText: string;
}

export interface DealershipInfo {
  name: string;
  handle: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  followersLabel: string;
  postsLabel: string;
  youtubeSubsLabel: string;
  totalCarsLabel: string;
  googleRating: string;
  googleReviewCount: number;
  address: string;
  landmark: string;
  secondaryBranch: string;
  hoursLabel: string;
  phones: string[];
  whatsappDigits: string;
  mapEmbedUrl: string;
  directionsUrl: string;
}
