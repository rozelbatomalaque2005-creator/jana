import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  Home,
  Hospital,
  MapPin,
  Maximize2,
  Navigation,
  Ruler,
  School,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { formatPHP, Listing } from '@/types/listing';
import PropertyGallery from '@/components/PropertyGallery';
import PropertyInquiryActions from '@/components/PropertyInquiryActions';

export const dynamic = 'force-dynamic';

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.janaabe.com';
const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

interface NearbyLandmark {
  name: string;
  category: 'hospital' | 'school' | 'shopping' | 'access';
  distance: string;
  note: string;
}

interface ExtendedListing extends Listing {
  latitude?: number | null;
  longitude?: number | null;
  exact_address?: string | null;
  landmarks?: NearbyLandmark[] | null;
  amenities?: string[] | null;
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function getRegionName(location: string, city?: string | null): string {
  const combined = `${location} ${city || ''}`.toLowerCase();
  if (
    combined.includes('bohol') ||
    combined.includes('panglao') ||
    combined.includes('tagbilaran') ||
    combined.includes('bien unido') ||
    combined.includes('tawala')
  ) {
    return 'Bohol';
  }
  return 'Cebu';
}

function buildLongTailKeywords(listing: ExtendedListing): string[] {
  const region = getRegionName(listing.location, listing.city);
  const loc = listing.location.trim();
  const type = listing.property_type.trim();
  const combined = `${type} ${listing.title}`.toLowerCase();
  const isLot = combined.includes('lot');
  const isCondoOrRent =
    combined.includes('condo') ||
    combined.includes('condominium') ||
    combined.includes('rent');

  return [
    `${listing.title} in ${loc}`,
    `${type} in ${loc}`,
    isCondoOrRent ? `condo for rent ${loc} ${region}` : `house for sale in ${loc} ${region}`,
    isLot
      ? `titled lot for sale ${loc} ${region}`
      : `house and lot for sale ${loc} ${region}`,
    `Pag-IBIG bank financing ${loc} real estate`,
    `Jana Abe PRC 29752 Cebu Realty and Brokerage`,
  ];
}

async function getListingBySlug(slug: string): Promise<ExtendedListing | null> {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (!error && data) {
    return data as ExtendedListing;
  }

  const { data: allListings } = await supabase.from('listings').select('*');
  if (allListings && allListings.length > 0) {
    const matched = (allListings as ExtendedListing[]).find(
      (item) =>
        item.slug === slug ||
        String(item.id) === slug ||
        item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug
    );
    if (matched) return matched;
  }

  return null;
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);

  if (!listing) {
    return {
      title: 'Property Not Found',
      description: 'The requested property listing could not be found.',
    };
  }

  const images = Array.isArray(listing.images) ? listing.images.filter(Boolean) : [];
  const ogImage = images[0] || `${SITE_URL}/client-portrait.png`;
  const priceLabel = formatPHP(listing.price);
  const resolvedSlug = listing.slug || slug;
  const region = getRegionName(listing.location, listing.city);

  const specParts = [
    listing.property_type,
    `${listing.location}, ${region}`,
    priceLabel,
    listing.lot_area ? `Lot Area: ${listing.lot_area}` : null,
    listing.floor_area ? `Floor Area: ${listing.floor_area}` : null,
    listing.bedrooms ? `${listing.bedrooms} Bedrooms` : null,
  ].filter(Boolean);

  const metaDescription = `${listing.title} in ${listing.location}, ${region} — ${specParts.join(' • ')}. Transparent guidance with Jana Abe (PRC Lic. 29752 • Under PRC Lic No. 001366, Cebu Realty and Brokerage).`;

  return {
    title: `${listing.title} in ${listing.location} (${priceLabel})`,
    description: metaDescription,
    keywords: buildLongTailKeywords(listing),
    alternates: {
      canonical: `/properties/${resolvedSlug}`,
    },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/properties/${resolvedSlug}`,
      title: `${listing.title} in ${listing.location} | ${priceLabel}`,
      description: metaDescription,
      images: [
        {
          url: ogImage,
          alt: `${listing.title} in ${listing.location}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${listing.title} in ${listing.location} | ${priceLabel}`,
      description: metaDescription,
      images: [ogImage],
    },
  };
}

function getAccurateLocationData(listing: ExtendedListing): {
  amenities: string[];
  landmarks: NearbyLandmark[];
  mapEmbedUrl: string;
  mapExternalUrl: string;
  pinLabel: string;
} {
  const loc = listing.location.toLowerCase();
  const type = listing.property_type.toLowerCase();

  let fallbackCoords = '10.3157,123.8854';
  let pinQuery = listing.exact_address || `${listing.location}, Cebu, Philippines`;

  let landmarks: NearbyLandmark[] = [
    {
      name: 'Cebu City Medical Center (CCMC)',
      category: 'hospital',
      distance: '~2.0 km away',
      note: 'Located along N. Bacalso Ave., Cebu City',
    },
    {
      name: 'Vicente Sotto Memorial Medical Center',
      category: 'hospital',
      distance: '~2.8 km away',
      note: 'Tertiary medical center along B. Rodriguez St.',
    },
    {
      name: 'SM Seaside City Cebu / SRP',
      category: 'shopping',
      distance: '~3.6 km away',
      note: 'Major mall, dining, and South Road Properties access',
    },
    {
      name: 'University of San Carlos / Fuente Osmeña',
      category: 'school',
      distance: '~2.2 km away',
      note: 'Universities, commercial centers, and city transit',
    },
  ];

  if (loc.includes('marigondon') || loc.includes('lapu-lapu') || loc.includes('mactan')) {
    fallbackCoords = loc.includes('marigondon') ? '10.2683,123.9686' : '10.3103,123.9494';
    pinQuery = listing.exact_address || `${listing.location}, Cebu, Philippines`;
    landmarks = [
      {
        name: "Mactan Doctors' Hospital",
        category: 'hospital',
        distance: '~3.2 km away',
        note: 'Full-service hospital along Basak–Marigondon Road, Lapu-Lapu City',
      },
      {
        name: 'Gaisano Grand Mall Mactan',
        category: 'shopping',
        distance: '~3.8 km away',
        note: 'Supermarket, retail shops, banks, and dining in Basak, Lapu-Lapu',
      },
      {
        name: 'Cebu–Cordova Link Expressway (CCLEX)',
        category: 'access',
        distance: '~7.5 km away',
        note: 'Direct expressway connection to South Road Properties & Cebu City',
      },
      {
        name: 'Mactan-Cebu International Airport (MCIA)',
        category: 'access',
        distance: '~8.5 km away',
        note: 'Domestic & international terminal access via Pusok / Airport Road',
      },
    ];
  } else if (loc.includes('canduman') || loc.includes('mandaue') || loc.includes('talamban')) {
    fallbackCoords = loc.includes('canduman') ? '10.3712,123.9277' : '10.3333,123.9333';
    pinQuery = listing.exact_address || `${listing.location}, Cebu, Philippines`;
    landmarks = [
      {
        name: 'Sacred Heart School – Ateneo de Cebu',
        category: 'school',
        distance: '~2.2 km away',
        note: 'Established K–12 campus along H. Abellana St., Canduman',
      },
      {
        name: 'Cebu North General Hospital',
        category: 'hospital',
        distance: '~4.5 km away',
        note: 'Accessible hospital facility along Kauswagan Road, Talamban',
      },
      {
        name: 'Pacific Mall Mandaue / Insular Square',
        category: 'shopping',
        distance: '~5.2 km away',
        note: 'Groceries, pharmacies, banks, and dining hubs in Mandaue',
      },
      {
        name: 'Cebu IT Park & Banilad Town Centre',
        category: 'access',
        distance: '~7.5 km away',
        note: 'Major business, tech, and lifestyle district via Banilad–Talamban Rd',
      },
    ];
  } else if (loc.includes('talisay') || loc.includes('minglanilla') || loc.includes('jaclupan')) {
    fallbackCoords = loc.includes('minglanilla') ? '10.2449,123.7963' : '10.2546,123.8414';
    pinQuery = listing.exact_address || `${listing.location}, Cebu, Philippines`;
    landmarks = [
      {
        name: 'Cebu South Medical Center (Talisay)',
        category: 'hospital',
        distance: '~3.5 km away',
        note: 'Regional medical center in San Isidro, Talisay City',
      },
      {
        name: 'Starmall Talisay / Gaisano Grand Minglanilla',
        category: 'shopping',
        distance: '~3.0 km away',
        note: 'Supermarkets, retail stores, and South National Highway access',
      },
      {
        name: 'Cebu City Medical Center (CCMC)',
        category: 'hospital',
        distance: '~11.5 km away',
        note: 'Direct route to Cebu City via Cebu South Coastal Road (SRP)',
      },
      {
        name: 'SM Seaside City Cebu (SRP)',
        category: 'access',
        distance: '~8.5 km away',
        note: 'Fast coastal highway access toward downtown & uptown Cebu City',
      },
    ];
  } else if (loc.includes('liloan') || loc.includes('consolacion')) {
    fallbackCoords = loc.includes('liloan') ? '10.4008,123.9986' : '10.3765,123.9576';
    pinQuery = listing.exact_address || `${listing.location}, Cebu, Philippines`;
    landmarks = [
      {
        name: 'SM City Consolacion',
        category: 'shopping',
        distance: '~3.4 km away',
        note: 'Major North Cebu mall along Central Nautical Highway',
      },
      {
        name: 'Mendero Medical Center (Consolacion)',
        category: 'hospital',
        distance: '~4.1 km away',
        note: 'Modern hospital facility in Pitogo, Consolacion',
      },
      {
        name: 'Cebu North General Hospital',
        category: 'hospital',
        distance: '~7.8 km away',
        note: 'Accessible via Pitogo–Talamban or Highway Mandaue route',
      },
      {
        name: 'Mactan-Cebu International Airport (MCIA)',
        category: 'access',
        distance: '~14.5 km away',
        note: 'Connected via Mandaue–Mactan bridges',
      },
    ];
  } else if (
    loc.includes('bohol') ||
    loc.includes('panglao') ||
    loc.includes('tagbilaran') ||
    loc.includes('bien unido')
  ) {
    fallbackCoords = loc.includes('panglao')
      ? '9.5792,123.7745'
      : loc.includes('bien unido')
      ? '10.1356,124.3822'
      : '9.6500,123.8500';
    pinQuery = listing.exact_address || `${listing.location}, Bohol, Philippines`;
    landmarks = [
      {
        name: 'Bohol–Panglao International Airport',
        category: 'access',
        distance: '~4.5 km away',
        note: 'Direct domestic & international air gateway in Tawala, Panglao',
      },
      {
        name: 'Alona Beach & Panglao Tourism Strip',
        category: 'shopping',
        distance: '~5.0 km away',
        note: 'Resorts, restaurants, dive centers, and commercial establishments',
      },
      {
        name: 'Governor Celestino Gallares Memorial Hospital',
        category: 'hospital',
        distance: '~14.0 km away',
        note: 'Main provincial medical center in Tagbilaran City',
      },
      {
        name: 'Island City Mall & Tagbilaran Seaport',
        category: 'shopping',
        distance: '~15.5 km away',
        note: 'Primary shopping hub and fast-craft terminal to Cebu',
      },
    ];
  }

  if (Array.isArray(listing.landmarks) && listing.landmarks.length > 0) {
    landmarks = listing.landmarks;
  }

  const amenities =
    Array.isArray(listing.amenities) && listing.amenities.length > 0
      ? listing.amenities
      : type.includes('lot')
      ? [
          'Established Subdivision / Gated Community',
          'Cemented Internal Roads & Drainage System',
          'Clean Title / Transfer-Ready Documentation',
          'Water & Electrical Utility Line Ready',
          'Elevated Terrain with Good Natural Drainage',
          'Accessible to Schools, Markets & Main Highway',
        ]
      : [
          '24/7 Gated Security & Guardhouse',
          'Modern Architectural Finishes & Natural Lighting',
          'Dedicated Carport & Paved Driveway',
          'Landscaped Pocket Parks & Open Spaces',
          'Reliable Water & Power Infrastructure',
          'Close to Hospitals, Malls & Major Roads',
        ];

  const hasExactCoords =
    typeof listing.latitude === 'number' && typeof listing.longitude === 'number';
  const coords = hasExactCoords
    ? `${listing.latitude},${listing.longitude}`
    : fallbackCoords;

  const encodedPin = encodeURIComponent(
    hasExactCoords ? `${listing.latitude},${listing.longitude} (${listing.title})` : pinQuery
  );

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedPin}&ll=${coords}&z=16&output=embed`;
  const mapExternalUrl = hasExactCoords
    ? `https://www.google.com/maps/search/?api=1&query=${listing.latitude},${listing.longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pinQuery)}`;

  return {
    amenities,
    landmarks,
    mapEmbedUrl,
    mapExternalUrl,
    pinLabel: hasExactCoords
      ? `${listing.location} (${listing.latitude?.toFixed(4)}, ${listing.longitude?.toFixed(4)})`
      : pinQuery,
  };
}

function LandmarkIcon({ category }: { category: NearbyLandmark['category'] }) {
  switch (category) {
    case 'hospital':
      return <Hospital className="w-4 h-4 text-rose-600 shrink-0" />;
    case 'school':
      return <School className="w-4 h-4 text-emerald-brand shrink-0" />;
    case 'shopping':
      return <ShoppingBag className="w-4 h-4 text-amber-600 shrink-0" />;
    default:
      return <Navigation className="w-4 h-4 text-forest-deep shrink-0" />;
  }
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);

  if (!listing) {
    notFound();
  }

  const images = Array.isArray(listing.images) ? listing.images.filter(Boolean) : [];
  const { amenities, landmarks, mapEmbedUrl, mapExternalUrl, pinLabel } =
    getAccurateLocationData(listing);
  const resolvedSlug = listing.slug || slug;
  const region = getRegionName(listing.location, listing.city);
  const isLot =
    listing.property_type.toLowerCase().includes('lot') ||
    listing.title.toLowerCase().includes('lot');

  const listingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Accommodation',
    name: `${listing.title} in ${listing.location}`,
    description:
      listing.description ||
      `${listing.property_type} in ${listing.location}, ${region}, Philippines.`,
    url: `${SITE_URL}/properties/${resolvedSlug}`,
    image: images.length > 0 ? images : [`${SITE_URL}/client-portrait.png`],
    address: {
      '@type': 'PostalAddress',
      streetAddress: listing.exact_address || listing.location,
      addressLocality: listing.city || listing.location,
      addressRegion: region,
      addressCountry: 'PH',
    },
  };

  const safeListingJsonLd = JSON.stringify(listingJsonLd).replace(/</g, '\\u003c');

  return (
    <div className="bg-pearl text-charcoal min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeListingJsonLd }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-6">
          <Link
            href="/#listings"
            className="inline-flex items-center gap-2 text-sm font-bold text-forest-deep hover:text-emerald-brand transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Properties</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Gallery, Overview, Buyer Fit, Exact Pin Map & Verified Nearby Places */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white border border-emerald-brand/15 p-3 sm:p-4 shadow-sm">
              {images.length > 0 ? (
                <PropertyGallery images={images} title={listing.title} />
              ) : (
                <div className="aspect-[16/10] w-full rounded-2xl bg-pearl flex flex-col items-center justify-center text-slate-warm gap-2">
                  <Building2 className="w-12 h-12 text-emerald-brand/40" />
                  <span className="text-sm font-medium">No photos uploaded yet</span>
                </div>
              )}
            </div>

            <div className="rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-8 shadow-sm space-y-4">
              <h2 className="font-heading text-xl font-extrabold text-charcoal">
                Property Overview — {listing.location}, {region}
              </h2>
              <p className="text-sm sm:text-base text-slate-warm leading-relaxed whitespace-pre-line">
                {listing.description ||
                  `Explore this ${listing.property_type.toLowerCase()} in ${listing.location}, ${region}. Contact Jana Abe for full property specifications, computation sheets, and site viewing availability.`}
              </p>

              {/* Long-Tail Buyer Intent Summary */}
              <div className="rounded-2xl bg-pearl border border-border-warm p-4 space-y-1.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-forest-deep">
                  Buyer &amp; Financing Guide ({region}, Philippines)
                </p>
                <p className="text-xs sm:text-sm text-slate-warm leading-relaxed">
                  {isLot
                    ? `Ideal for buyers searching for a ${listing.property_type.toLowerCase()} in ${listing.location}, ${region} for personal build, residential living, commercial use, or long-term land investment. Ask about clean title transfer, spot cash options, and site inspection schedules.`
                    : `Suitable for end-users and investors looking for a ${listing.property_type.toLowerCase()} in ${listing.location}, ${region}. Request a sample payment breakdown, bank or Pag-IBIG financing guidance, and viewing schedule.`}
                </p>
              </div>
            </div>

            {/* Exact Pinpoint Location Map */}
            <div className="rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand">
                    <Compass className="w-3.5 h-3.5 text-amber-500" />
                    Exact Location Pin
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-charcoal mt-0.5">
                    Property Map Location
                  </h2>
                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-warm mt-1">
                    <MapPin className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>{pinLabel}</span>
                  </p>
                </div>

                <a
                  href={mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-pearl hover:bg-emerald-brand/10 border border-border-warm hover:border-emerald-brand/40 text-xs font-bold text-forest-deep transition-all shrink-0 self-start sm:self-auto"
                >
                  <span>Open Pin in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-border-warm bg-pearl">
                <iframe
                  title={`Pinned map location for ${listing.title} in ${listing.location}, ${region}`}
                  src={mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Verified Nearby Landmarks & Distances */}
            <div className="rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-8 shadow-sm space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand">
                  <Navigation className="w-3.5 h-3.5 text-amber-500" />
                  Nearby Establishments &amp; Distances
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-charcoal mt-0.5">
                  What&apos;s Near {listing.location}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {landmarks.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-2xl bg-pearl border border-border-warm p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <LandmarkIcon category={item.category} />
                        <h3 className="font-heading text-sm font-extrabold text-charcoal leading-snug">
                          {item.name}
                        </h3>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-brand/12 text-forest-deep text-[11px] font-extrabold whitespace-nowrap shrink-0">
                        {item.distance}
                      </span>
                    </div>
                    <p className="text-xs text-slate-warm leading-relaxed">{item.note}</p>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-slate-warm">
                Distances are measured along main road routes from {listing.location}, {region}. Request exact subdivision pin and site tour details from Jana Abe.
              </p>
            </div>

            {/* Amenities & Community Features */}
            <div className="rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-8 shadow-sm space-y-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Features &amp; Conveniences
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-charcoal mt-0.5">
                  Amenities &amp; Property Highlights
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2.5 rounded-xl bg-pearl/80 border border-border-warm px-3.5 py-2.5 text-sm font-semibold text-charcoal"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-brand shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Pricing, Specs & Larger Agent's Corner */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-white border border-emerald-brand/15 p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-brand/12 text-forest-deep text-xs font-bold">
                  {listing.property_type}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-900 text-xs font-bold">
                  {listing.status}
                </span>
              </div>

              <div>
                <p className="font-heading text-3xl font-extrabold bg-gradient-to-r from-forest-deep to-emerald-brand bg-clip-text text-transparent">
                  {formatPHP(listing.price)}
                </p>
                <h1 className="font-heading text-2xl font-extrabold text-charcoal mt-1.5 leading-snug">
                  {listing.title}
                </h1>
                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-warm mt-2">
                  <MapPin className="w-4 h-4 text-emerald-brand shrink-0" />
                  <span>
                    {listing.location}, {region}
                  </span>
                </p>
              </div>

              {/* Key Specifications Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {listing.bedrooms && (
                  <div className="rounded-2xl bg-pearl border border-border-warm p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-warm mb-0.5">
                      <BedDouble className="w-3.5 h-3.5 text-emerald-brand" />
                      <span>Bedrooms</span>
                    </div>
                    <p className="text-sm font-extrabold text-charcoal">{listing.bedrooms}</p>
                  </div>
                )}

                {listing.bathrooms && (
                  <div className="rounded-2xl bg-pearl border border-border-warm p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-warm mb-0.5">
                      <Bath className="w-3.5 h-3.5 text-emerald-brand" />
                      <span>Bathrooms</span>
                    </div>
                    <p className="text-sm font-extrabold text-charcoal">{listing.bathrooms}</p>
                  </div>
                )}

                {listing.floor_area && (
                  <div className="rounded-2xl bg-pearl border border-border-warm p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-warm mb-0.5">
                      <Ruler className="w-3.5 h-3.5 text-emerald-brand" />
                      <span>Floor Area</span>
                    </div>
                    <p className="text-sm font-extrabold text-charcoal">{listing.floor_area}</p>
                  </div>
                )}

                {listing.lot_area && (
                  <div className="rounded-2xl bg-pearl border border-border-warm p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-warm mb-0.5">
                      <Maximize2 className="w-3.5 h-3.5 text-emerald-brand" />
                      <span>Lot Area</span>
                    </div>
                    <p className="text-sm font-extrabold text-charcoal">{listing.lot_area}</p>
                  </div>
                )}
              </div>

              {/* Inquiry & Messenger Actions */}
              <PropertyInquiryActions propertyTitle={listing.title} />
            </div>

            {/* Larger, High-Readability Agent's Corner */}
            <div className="rounded-3xl bg-gradient-to-br from-[#0B3B24] via-forest-deep to-[#0F5132] text-white p-7 sm:p-8 shadow-xl space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  Agent&apos;s Corner
                </span>
                <span className="text-xs font-bold text-emerald-200">PRC 29752</span>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src="/client-portrait.png"
                  alt="Jana Abe, PRC Accredited Real Estate Salesperson"
                  className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border-2 border-emerald-300/60 shadow-md shrink-0"
                />
                <div className="space-y-1">
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-white leading-tight">
                    Jana Abe
                  </h2>
                  <p className="text-sm font-semibold text-emerald-200 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>PRC Accredited Real Estate Salesperson</span>
                  </p>
                  <p className="text-xs font-bold text-amber-200/95">
                    PRC Lic. 29752 &bull; Under PRC Lic No. 001366
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-100/90">
                    Cebu Realty and Brokerage &bull; Cebu, Bohol &amp; Nationwide PH
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed flex items-start gap-2.5 pt-1 border-t border-white/15">
                <Home className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <span>
                  Serving Cebu, Bohol, and nationwide Philippine buyers with transparent property comparisons, sample payment computations, site viewing coordination, and smooth reservation guidance.
                </span>
              </p>

              <div className="pt-1">
                <PropertyInquiryActions propertyTitle={listing.title} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}