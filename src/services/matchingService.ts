import { ClothingListing, UserProfile } from "../types";

export interface Recipient extends UserProfile {
  distance: number;
  needDescription: string;
  urgencyLevel: 'high' | 'medium' | 'low';
}

const MOCK_RECIPIENTS: Recipient[] = [
  {
    uid: 'rec1',
    name: 'City Hope Shelter',
    email: 'contact@cityhope.org',
    role: 'receiver',
    organization: 'City Hope NGO',
    distance: 2.4,
    needDescription: 'Currently seeking winter jackets and warm blankets for the homeless population.',
    urgencyLevel: 'high',
    location: { lat: 40.7128, lng: -74.0060, address: '123 Main St, NY' }
  },
  {
    uid: 'rec2',
    name: 'Kids First Foundation',
    email: 'info@kidsfirst.org',
    role: 'receiver',
    organization: 'Kids First',
    distance: 5.1,
    needDescription: 'Always in need of school clothes and shoes for children ages 5-12.',
    urgencyLevel: 'medium',
    location: { lat: 40.7306, lng: -73.9352, address: '456 Kid Ave, NY' }
  },
  {
    uid: 'rec3',
    name: 'Refugee Welcome Center',
    email: 'support@refugeewelcome.org',
    role: 'receiver',
    organization: 'Refugee Support Network',
    distance: 8.7,
    needDescription: 'General clothing needed for incoming families, especially versatile all-season wear.',
    urgencyLevel: 'high',
    location: { lat: 40.6782, lng: -73.9442, address: '789 Welcome Blvd, NY' }
  }
];

export function getRecommendedRecipients(listing: Partial<ClothingListing>): Recipient[] {
  // Simple scoring system
  return MOCK_RECIPIENTS.map(recipient => {
    let score = 0;
    
    // Proximity score (higher score for closer)
    score += (10 - recipient.distance) * 2;

    // Urgency score
    if (recipient.urgencyLevel === 'high') score += 10;
    if (recipient.urgencyLevel === 'medium') score += 5;

    // Content match scoring (Heuristics)
    const needDesc = recipient.needDescription.toLowerCase();
    const itemType = listing.type?.toLowerCase() || '';
    const itemSeason = listing.season?.toLowerCase() || '';
    const itemGender = listing.gender?.toLowerCase() || '';

    if (needDesc.includes(itemType)) score += 15;
    if (needDesc.includes(itemSeason)) score += 10;
    if (itemGender === 'kids' && needDesc.includes('children')) score += 15;

    return { ...recipient, score };
  })
  .sort((a, b) => (b as any).score - (a as any).score)
  .slice(0, 3);
}
