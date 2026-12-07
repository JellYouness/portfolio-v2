import { Caveat } from 'next/font/google';

// Handwriting face for doodle notes. Kept out of Doodle.tsx ('use client') so server components can use it.
export const hand = Caveat({ subsets: ['latin'], weight: ['500', '700'] });
