import type { PortfolioProject, ProjectCategory } from '../data/studioContent';

export function filterProjectsByCategory(
  projects: PortfolioProject[],
  category: ProjectCategory
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getWrappedCarouselIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  totalItems: number
): number {
  if (totalItems <= 0) {
    return 0;
  }
  if (direction === 'next') {
    return (currentIndex + 1) % totalItems;
  }
  return (currentIndex - 1 + totalItems) % totalItems;
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSlideCounter(index: number, total: number): string {
  const safeTotal = Math.max(total, 1);
  const current = Math.min(Math.max(index + 1, 1), safeTotal);
  return `${String(current).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}
