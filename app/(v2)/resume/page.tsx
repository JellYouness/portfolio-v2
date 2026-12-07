import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Resume from '@/components/Resume';
import { getProjects, getResume } from '@/lib/db';

export const metadata: Metadata = {
    title: 'Resume: Tech Lead & Full-Stack Developer',
    description: 'Resume of Youness Jellouli, Tech Lead and full-stack developer in Casablanca: experience, shipped projects, skills (Next.js, React, TypeScript, NestJS, Laravel, PostgreSQL) and education.',
    alternates: { canonical: '/resume' },
    // openGraph replaces the layout's, so the image is repeated here.
    openGraph: { url: '/resume', type: 'profile', siteName: 'Youness Jellouli', images: [{ url: '/og-image.webp', width: 1200, height: 630, alt: 'Youness Jellouli, full-stack developer' }] }
};

export const revalidate = 3600;

const page = async () => {
    const [data, projects] = await Promise.all([getResume(), getProjects()]);
    return (
        <>
            <Resume data={data} projectList={projects} />
            <Footer />
        </>
    );
};

export default page;
