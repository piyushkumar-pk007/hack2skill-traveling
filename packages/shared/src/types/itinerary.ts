export type ActivityType =
  | 'culture'
  | 'food'
  | 'nature'
  | 'transport'
  | 'accommodation'
  | 'leisure'
  | 'shopping'
  | 'adventure';

export type CostTier = 'free' | '$' | '$$' | '$$$';

export interface Activity {
  id: string;
  time: string;
  name: string;
  description: string;
  type: ActivityType;
  cost: CostTier;
  duration: string;
  location?: string;
  coordinates?: { lat: number; lng: number };
  bookingUrl?: string;
  tags: string[];
}

export interface ItineraryDay {
  day: number;
  date: string;
  title: string;
  theme: string;
  activities: Activity[];
}

export interface Itinerary {
  id: string;
  tripId: string;
  destination: string;
  summary: string;
  highlights: string[];
  stats: {
    days: number;
    budgetEstimate: string;
    activities: number;
    accommodation: string;
  };
  alerts: Array<{ type: 'warning' | 'info'; message: string }>;
  days: ItineraryDay[];
  generatedAt: string;
}
