import { ServicePage, serviceMetadata, serviceParams, type Props } from '@/components/pages/ServicePage';

export const revalidate = 3600;
export const dynamicParams = false;
export const generateStaticParams = () => serviceParams('fr');
export const generateMetadata = (props: Props) => serviceMetadata('fr', props);

export default function Page(props: Props) {
    return <ServicePage lang="fr" {...props} />;
}
