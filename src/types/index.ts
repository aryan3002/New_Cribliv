// Property Types
export interface Property {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  bhk: BHKType;
  price: number;
  deposit: number;
  area: number; // in sq ft
  furnishing: FurnishingType;
  facing: FacingDirection;
  floor: number;
  totalFloors: number;
  availableFrom: string;
  
  // Location
  address: string;
  locality: string;
  city: City;
  state: string;
  pincode: string;
  landmark?: string;
  nearMetro: boolean;
  metroStation?: string;
  
  // Features
  amenities: Amenity[];
  isVerified: boolean;
  isPetFriendly: boolean;
  isBachelorFriendly: boolean;
  isVastuCompliant: boolean;
  vegetarianOnly: boolean;
  
  // Images
  images: PropertyImage[];
  
  // Owner
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  
  // Meta
  createdAt: string;
  updatedAt: string;
  views: number;
  favorites: number;
}

export interface PropertyImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

export type PropertyType = 
  | 'apartment'
  | 'independent-house'
  | 'villa'
  | 'pg'
  | 'flat'
  | 'studio';

export type BHKType = 
  | '1RK'
  | '1BHK'
  | '2BHK'
  | '3BHK'
  | '4BHK'
  | '4+BHK'
  | 'single'
  | 'double'
  | 'triple';

export type FurnishingType = 
  | 'furnished'
  | 'semi-furnished'
  | 'unfurnished';

export type FacingDirection = 
  | 'north'
  | 'south'
  | 'east'
  | 'west'
  | 'north-east'
  | 'north-west'
  | 'south-east'
  | 'south-west';

export type City = 
  | 'mumbai'
  | 'delhi'
  | 'bangalore'
  | 'pune'
  | 'hyderabad'
  | 'chennai'
  | 'kolkata'
  | 'ahmedabad'
  | 'noida'
  | 'gurugram'
  | 'lucknow'
  | 'jaipur';

export type Amenity = 
  | 'ac'
  | 'wifi'
  | 'parking'
  | 'power-backup'
  | 'water-supply-24x7'
  | 'gated-society'
  | 'gym'
  | 'swimming-pool'
  | 'lift'
  | 'security'
  | 'cctv'
  | 'play-area'
  | 'club-house'
  | 'garden'
  | 'intercom'
  | 'fire-safety'
  | 'visitor-parking'
  | 'servant-room'
  | 'washing-machine'
  | 'refrigerator'
  | 'tv'
  | 'microwave'
  | 'gas-pipeline'
  | 'balcony';

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  userType: UserType;
  isVerified: boolean;
  profileCompleted: boolean;
  createdAt: string;
}

export type UserType = 'tenant' | 'owner' | 'both';

// Filter Types
export interface PropertyFilters {
  city?: City;
  locality?: string;
  propertyType?: PropertyType[];
  bhk?: BHKType[];
  priceMin?: number;
  priceMax?: number;
  furnishing?: FurnishingType[];
  facing?: FacingDirection[];
  amenities?: Amenity[];
  isPetFriendly?: boolean;
  isBachelorFriendly?: boolean;
  isVastuCompliant?: boolean;
  vegetarianOnly?: boolean;
  nearMetro?: boolean;
  isVerified?: boolean;
}

// Search Types
export interface SearchSuggestion {
  id: string;
  text: string;
  type: 'city' | 'locality' | 'landmark';
  city?: City;
}

// Booking Types
export interface Booking {
  id: string;
  propertyId: string;
  tenantId: string;
  status: BookingStatus;
  visitDate?: string;
  createdAt: string;
}

export type BookingStatus = 
  | 'pending'
  | 'confirmed'
  | 'visited'
  | 'booked'
  | 'cancelled';

// Review Types
export interface Review {
  id: string;
  propertyId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

// Language
export type Language = 'en' | 'hi';

// Theme
export type Theme = 'light' | 'dark' | 'system';
