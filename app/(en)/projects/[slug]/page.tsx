import { ProjectPage, projectMetadata, projectParams, type Props } from '@/components/pages/ProjectPage';

export const revalidate = 3600;
export const generateStaticParams = projectParams;
export const generateMetadata = (props: Props) => projectMetadata('en', props);

export default function Page(props: Props) {
    return <ProjectPage lang="en" {...props} />;
}
