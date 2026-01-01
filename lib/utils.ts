import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getPerformanceColor(value: number): 'green' | 'yellow' | 'red' {
  if (value >= 70) return 'green';
  if (value >= 40) return 'yellow';
  return 'red';
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}
