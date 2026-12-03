export interface Listing {
  id: number;
  slug: string;
  ref_code: string | null;
  title: string;
  location: string;
  city: string;
  property_type: string;
  price: number;
  status: string;
  bedrooms: string | null;
  bathrooms: string | null;
  floor_area: string | null;
  lot_area: string | null;
  is_featured: boolean;
  description: string | null;
  inclusions: string[] | null;
  images: string[] | null;
  created_at?: string;
}

export function formatPHP(price: number): string {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(price);
}