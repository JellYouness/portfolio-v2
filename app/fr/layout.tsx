import type { Metadata } from 'next';
import '../globals.css';
import Shell from '@/components/Shell';
import { siteMetadata } from '@/lib/seo';

export const metadata: Metadata = siteMetadata("fr");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return <Shell lang="fr">{children}</Shell>;
}
