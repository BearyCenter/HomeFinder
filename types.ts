export interface PropertyLocation {
  lat: number;
  lng: number;
  zone: string;
}

export interface PropertyMedia {
  images: string[];
  videoUrl: string;
  tour360Url: string;
}

export interface PropertySpecs {
  bedrooms: number;
  bathrooms: number;
  area: string; // e.g., "50 ตร.ว."
}

export interface PropertyHighlights {
  mobility: string;
  lifestyle: string;
  essentials: string;
  environment: string;
}

export interface Property {
  id: string;
  title: string;
  price: string;
  location: PropertyLocation;
  media: PropertyMedia;
  specs: PropertySpecs;
  highlights: PropertyHighlights;
  description: string;
}
