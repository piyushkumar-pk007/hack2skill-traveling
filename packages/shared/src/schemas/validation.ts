import { z } from 'zod';

const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const hhmm = /^\d{2}:\d{2}$/;

export const TravelStyleSchema = z.enum([
  'culture',
  'food',
  'nature',
  'adventure',
  'relaxation',
  'nightlife',
  'photography',
  'shopping',
]);

export const TripPreferencesSchema = z
  .object({
    destination: z.string().min(2).max(100),
    origin: z.string().min(2).max(100),
    startDate: z.string().regex(isoDate),
    endDate: z.string().regex(isoDate),
    styles: z.array(TravelStyleSchema).min(1),
    pace: z.enum(['relaxed', 'moderate', 'packed']),
    groupType: z.enum(['solo', 'couple', 'friends', 'family']),
    accommodation: z.enum(['budget', 'midrange', 'luxury', 'airbnb']),
    budgetUSD: z.number().min(100).max(100_000),
    specialRequirements: z.string().max(500).optional(),
  })
  .refine((value) => value.endDate >= value.startDate, {
    message: 'endDate must be on or after startDate',
    path: ['endDate'],
  });

export const ActivitySchema = z.object({
  id: z.string().uuid(),
  time: z.string().regex(hhmm),
  name: z.string().min(1),
  description: z.string().min(1),
  type: z.enum([
    'culture',
    'food',
    'nature',
    'transport',
    'accommodation',
    'leisure',
    'shopping',
    'adventure',
  ]),
  cost: z.enum(['free', '$', '$$', '$$$']),
  duration: z.string().min(1),
  location: z.string().optional(),
  coordinates: z
    .object({
      lat: z.number(),
      lng: z.number(),
    })
    .optional(),
  bookingUrl: z.string().url().optional(),
  tags: z.array(z.string()),
});

export const ItineraryDaySchema = z.object({
  day: z.number().int().min(1),
  date: z.string().regex(isoDate),
  title: z.string().min(1),
  theme: z.string().min(1),
  activities: z.array(ActivitySchema),
});

export const ItinerarySchema = z.object({
  id: z.string().uuid(),
  tripId: z.string(),
  destination: z.string().min(2),
  summary: z.string().min(10),
  highlights: z.array(z.string()).min(1),
  stats: z.object({
    days: z.number().int().min(1),
    budgetEstimate: z.string().min(1),
    activities: z.number().int().min(0),
    accommodation: z.string().min(1),
  }),
  alerts: z.array(
    z.object({
      type: z.enum(['warning', 'info']),
      message: z.string().min(1),
    }),
  ),
  days: z.array(ItineraryDaySchema).min(1),
  generatedAt: z.string().datetime(),
});

export const TravelUpdateSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(['weather', 'safety', 'event', 'transport', 'entry']),
  severity: z.enum(['info', 'warning', 'alert']),
  title: z.string().min(1),
  description: z.string().min(1),
  source: z.string().min(1),
  destination: z.string().min(1),
  validFrom: z.string().datetime().optional(),
  validUntil: z.string().datetime().optional(),
  createdAt: z.string().datetime(),
});

export const UpdatesFeedSchema = z.object({
  destination: z.string().min(1),
  updatedAt: z.string().datetime(),
  updates: z.array(TravelUpdateSchema),
});

export const ChatMessageSchema = z.object({
  message: z.string().min(1).max(1000),
  tripId: z.string().uuid().optional(),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1),
      }),
    )
    .max(20),
});

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
  name: z.string().min(2).max(100),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});
