import type { StayOption, TransportOption } from './types';

export const sampleTransport: TransportOption[] = [
  { id: 't1', mode: 'train', operator: 'Rajdhani (NDLS)', route: 'Delhi → Dehradun', duration: '5h 45m', price: 1285 },
  { id: 't2', mode: 'bus', operator: 'Uttarakhand Roadways', route: 'Delhi → Dehradun', duration: '7h 30m', price: 780 },
  { id: 't3', mode: 'flight', operator: 'IndiGo', route: 'DEL → DED', duration: '55m', price: 4899 },
];

export const sampleStays: StayOption[] = [
  { id: 's1', name: 'Riverside Cottage', location: 'Sankri', pricePerNight: 2200, rating: 4.6, tag: 'Trek base' },
  { id: 's2', name: 'Mountain View Homestay', location: 'Sankri', pricePerNight: 1650, rating: 4.4, tag: 'Budget' },
  { id: 's3', name: 'The Cedar Lodge', location: 'Sankri', pricePerNight: 4800, rating: 4.8, tag: 'Premium' },
];