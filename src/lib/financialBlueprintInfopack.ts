export interface CountryTravelInfo {
  id: 'hu' | 'ro' | 'es' | 'cz';
  country: string;
  partnerName: string;
  partnerUrl: string;
  isInternalLink?: boolean;
  maxReimbursementEUR: number;
  depositHeadline: string;
  depositDetail: string;
  spotsLabel: string;
}

export const COUNTRY_TRAVEL_DATA: CountryTravelInfo[] = [
  {
    id: 'hu',
    country: 'Hungary',
    partnerName: 'Orion Fiatalok Informális Csoportja (host)',
    partnerUrl: '/about',
    isInternalLink: true,
    maxReimbursementEUR: 56,
    depositHeadline: '€50 refundable deposit',
    depositDetail:
      'Participants from Hungary pay a €50 refundable deposit to confirm their place. Payment details are shared after selection, and travel and deposit are refunded after the finalization of the exchange for each individual participant, including their dissemination.',
    spotsLabel: '10 participants',
  },
  {
    id: 'ro',
    country: 'Romania',
    partnerName: 'Asociația Elemdiar',
    partnerUrl: 'https://www.elemdiar.eu/',
    maxReimbursementEUR: 285,
    depositHeadline: 'Travel tickets count as deposit',
    depositDetail:
      'No separate cash deposit is required. Your booked travel tickets to Tokaj confirm your place.',
    spotsLabel: '10 participants',
  },
  {
    id: 'es',
    country: 'Spain',
    partnerName: 'Txokosarea',
    partnerUrl: 'https://coyotenetwork.eu/orgs/txokosarea',
    maxReimbursementEUR: 309,
    depositHeadline: 'Travel tickets count as deposit',
    depositDetail:
      'No separate cash deposit is required. Your booked travel tickets to Tokaj confirm your place.',
    spotsLabel: '10 participants',
  },
  {
    id: 'cz',
    country: 'Czechia',
    partnerName: 'Youth Group Novae',
    partnerUrl: 'https://novaeyouth.eu/',
    maxReimbursementEUR: 285,
    depositHeadline: 'Travel tickets count as deposit',
    depositDetail:
      'No separate cash deposit is required. Your booked travel tickets to Tokaj confirm your place.',
    spotsLabel: '10 participants',
  },
];

export type VenuePhotoCategory = 'tokaj' | 'accommodation';

export interface VenuePhotoSlot {
  id: string;
  category: VenuePhotoCategory;
  src: string;
  title: string;
  caption: string;
  alt: string;
  location: string;
  hasFile?: boolean;
}

/**
 * Drop real photos into public/photos/projects/the-financial-blueprint/ using these filenames
 * (tokaj-1.jpg, tokaj-2.jpg, accommodation-1.jpg, accommodation-2.jpg) and they appear automatically.
 */
export const VENUE_PHOTO_SLOTS: VenuePhotoSlot[] = [
  {
    id: 'tokaj-1',
    category: 'tokaj',
    src: '/photos/projects/the-financial-blueprint/tokaj-1.jpg',
    title: 'Bodrogkeresztúr & the Tokaj hills',
    caption: 'Vineyard slopes and country roads around Bodrogkeresztúr in northeast Hungary.',
    alt: 'Sunset view over the vineyard hills and country road in the Tokaj wine region, Hungary',
    location: 'Bodrogkeresztúr, Tokaj region',
    hasFile: true,
  },
  {
    id: 'accommodation-1',
    category: 'accommodation',
    src: '/photos/projects/the-financial-blueprint/accommodation-1.jpg',
    title: 'Shared apartment rooms',
    caption: 'Separate apartments for women and men with wooden bunk beds, bed linen, and private apartment bathrooms.',
    alt: 'Shared room with wooden bunk beds inside Betlehem Evangélikus Pihenőház in Bodrogkeresztúr',
    location: 'Betlehem Evangélikus Pihenőház',
    hasFile: true,
  },
  {
    id: 'accommodation-2',
    category: 'accommodation',
    src: '/photos/projects/the-financial-blueprint/accommodation-2.jpg',
    title: 'Dining hall & common space',
    caption: 'On-site dining room at Betlehem Evangélikus Pihenőház where breakfast, lunch, and dinner are served daily.',
    alt: 'Warm wooden tables inside the dining hall of Betlehem Evangélikus Pihenőház guesthouse',
    location: 'Betlehem Evangélikus Pihenőház',
    hasFile: true,
  },
  {
    id: 'tokaj-2',
    category: 'tokaj',
    src: '/photos/projects/the-financial-blueprint/tokaj-2.jpg',
    title: 'Nearby city & region',
    caption: 'Historic central European architecture and town squares in the wider Tokaj and Košice region.',
    alt: 'Aerial view over a historic central European town square surrounded by trees and hills',
    location: 'Wider region',
    hasFile: true,
  },
];

export interface ExchangeMomentPhoto {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
  projectCredit: string;
}

/**
 * Authentic documentary photos from real Orion Erasmus+ exchanges.
 * Add more entries here whenever new project photos are added to public/images/projects/ or public/photos/projects/.
 */
export const EXCHANGE_MOMENT_PHOTOS: ExchangeMomentPhoto[] = [
  {
    id: 'intercultural-night',
    label: 'Intercultural night',
    src: '/images/projects/reforest-1.jpg',
    alt: 'Participants laughing together while presenting their illustrated national poster during an intercultural night',
    caption:
      'Swapping stories, dishes, and traditions during the intercultural night.',
    projectCredit: 'ReForest exchange, October 2026',
  },
  {
    id: 'full-cohort',
    label: '40 people, one group',
    src: '/images/projects/reforest-2.jpg',
    alt: 'Forty international youth exchange participants and group leaders smiling together outdoors',
    caption:
      'Ten days together turns four national groups into one circle of friends.',
    projectCredit: 'ReForest exchange, October 2026',
  },
  {
    id: 'hands-on',
    label: 'Learning side by side',
    src: '/images/projects/reforest-3.jpg',
    alt: 'Participants collaborating outdoors during a hands-on youth exchange activity',
    caption:
      'Hands-on teamwork where everyone joins in, no matter their background.',
    projectCredit: 'ReForest exchange, October 2026',
  },
];


