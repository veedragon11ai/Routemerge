import type { Experience, OperatorOffer } from '@/data/types';
import { experiences } from '@/data/experiences';

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((e) => e.id === id);
}

export function experienceStats(exp: Experience) {
  const prices = exp.operators.map((o) => o.price);
  const cheapest = Math.min(...prices);
  const priciest = Math.max(...prices);
  const fromPrice = cheapest;
  return {
    cheapest,
    priciest,
    fromPrice,
    operatorCount: exp.operators.length,
  };
}

export function sortOperators(
  operators: OperatorOffer[],
  sort: 'price' | 'batch' | 'verified'
): OperatorOffer[] {
  const copy = [...operators];
  if (sort === 'price') copy.sort((a, b) => a.price - b.price);
  if (sort === 'batch') copy.sort((a, b) => a.batchMin - b.batchMin);
  if (sort === 'verified') copy.sort((a, b) => Number(b.verified) - Number(a.verified));
  return copy;
}

export function searchExperiences(query: string, stateName?: string): Experience[] {
  const q = query.trim().toLowerCase();
  return experiences.filter((e) => {
    if (stateName && !e.state.toLowerCase().includes(stateName.toLowerCase())) {
      return false;
    }
    if (!q) return true;
    return (
      e.name.toLowerCase().includes(q) ||
      e.state.toLowerCase().includes(q) ||
      e.category.includes(q)
    );
  });
}

export function popularByOperatorCount(limit = 8): Experience[] {
  return [...experiences]
    .sort((a, b) => b.operators.length - a.operators.length)
    .slice(0, limit);
}