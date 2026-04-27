export type ClothingType = 'shirt' | 'pants' | 'jacket' | 'shoes' | 'dress' | 'other';
export type Condition = 'new' | 'good' | 'fair' | 'poor';
export type Gender = 'mens' | 'womens' | 'unisex' | 'kids';
export type Season = 'winter' | 'summer' | 'autumn' | 'spring' | 'all-season';

export interface ClothingListing {
  id?: string;
  type: ClothingType;
  size: string;
  condition: Condition;
  gender: Gender;
  season: Season;
  color: string;
  description: string;
  imageUrl: string;
  donorId: string;
  receiverId?: string;
  status: 'available' | 'matched' | 'received';
  urgency: boolean;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  createdAt: number;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: 'donor' | 'receiver';
  organization?: string; // For NGOs/Shelters
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
}

export interface AIAnalysisResult {
  type: ClothingType;
  color: string;
  condition: Condition;
  suggestedTags: string[];
  description: string;
}
