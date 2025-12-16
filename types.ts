export interface Project {
  id: string;
  title: string;
  category: string;
  description: string; // Short description for card
  status: 'LIVE' | 'ARCHIVED';
  imageUrl: string;
  // Extended details
  year?: string;
  client?: string;
  services?: string[];
  challenge?: string;
  solution?: string;
  result?: string;
  gallery?: string[]; // Array of image URLs
}

export interface ServiceTier {
  id: string;
  title: string;
  subtitle: string;
  price?: string;
  features: string[];
  tag: string;
  tagColor: 'acid' | 'inferno' | 'electric';
}

export interface NavItem {
  label: string;
  href: string;
}