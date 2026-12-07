import Footer from '@/components/Footer';
import Resume from '@/components/Resume';
import { getProjects, getResume, localizeProject } from '@/lib/db';
import { resumeMetadata } from '@/lib/seo';

export const metadata = resumeMetadata('fr');
export const revalidate = 3600;

export default async function Page() {
    const [data, projects] = await Promise.all([getResume('fr'), getProjects()]);
    return (
        <>
            <Resume data={data} projectList={projects.map((p) => localizeProject(p, 'fr'))} />
            <Footer lang="fr" />
        </>
    );
}
