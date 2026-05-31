export type TravelStyle =
  | 'culture'
  | 'food'
  | 'nature'
  | 'adventure'
  | 'relaxation'
  | 'nightlife'
  | 'photography'
  | 'shopping';

export type TripPace = 'relaxed' | 'moderate' | 'packed';
export type GroupType = 'solo' | 'couple' | 'friends' | 'family';
export type AccommodationType = 'budget' | 'midrange' | 'luxury' | 'airbnb';

export interface TripPreferences {
  destination: string;
  origin: string;
  startDate: string;
  endDate: string;
  styles: TravelStyle[];
  pace: TripPace;
  groupType: GroupType;
  accommodation: AccommodationType;
  budgetUSD: number;
  specialRequirements?: string;
}

export interface Trip {
  id: string;
  userId: string;
  preferences: TripPreferences;
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'confirmed' | 'completed';
}
