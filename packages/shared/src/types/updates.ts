export type UpdateType = 'weather' | 'safety' | 'event' | 'transport' | 'entry';
export type UpdateSeverity = 'info' | 'warning' | 'alert';

export interface TravelUpdate {
  id: string;
  type: UpdateType;
  severity: UpdateSeverity;
  title: string;
  description: string;
  source: string;
  destination: string;
  validFrom?: string;
  validUntil?: string;
  createdAt: string;
}

export interface UpdatesFeed {
  destination: string;
  updatedAt: string;
  updates: TravelUpdate[];
}
