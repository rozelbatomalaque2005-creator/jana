export interface Listing {
  id: number | string;
  slug: string;
  ref_code?: string | null;
  title: string;
  location?: string | null;
  city: string;
  property_type?: string | null;
  price: number;
  status?: string | null;
  bedrooms?: string | number | null;
  bathrooms?: string | number | null;
  floor_area?: string | number | null;
  lot_area?: string | number | null;
  is_featured?: boolean | null;
  description?: string | null;
  inclusions?: string[] | null;
  images?: string[] | null;
  created_at?: string | null;
}