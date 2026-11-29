export type ExperienceCategory =
  | 'trek'
  | 'weekend'
  | 'pilgrimage'
  | 'beach'
  | 'heritage'
  | 'wildlife'
  | 'backwaters';

export type OperatorOffer = {
  id: string;
  name: string;
  price: number;
  batchMin: number;
  batchMax: number;
  verified: boolean;
  highlights: string[];
};

export type Experience = {
  id: string;
  name: string;
  state: string;
  category: ExperienceCategory;
  durationLabel: string;
  maxElevationM?: number;
  difficulty?: string;
  operators: OperatorOffer[];
  summary: string;
};

export type IndiaRegion = {
  id: string;
  name: string;
  experienceCount: number;
  maxOperators: number;
};

export type TransportOption = {
  id: string;
  mode: 'flight' | 'train' | 'bus';
  operator: string;
  route: string;
  duration: string;
  price: number;
};

export type StayOption = {
  id: string;
  name: string;
  location: string;
  pricePerNight: number;
  rating: number;
  tag: string;
};