import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// WebP files in public/ are already sized for the web, so they skip Vercel's image optimizer:
// it answers 402 for pictures it hasn't cached once the plan's monthly quota is used up.
export const isWebReady = (src: string) => src.endsWith('.webp');
