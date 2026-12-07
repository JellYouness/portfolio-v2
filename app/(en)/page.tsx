import { HomePage } from '@/components/pages/HomePage';

// Static until the dashboard saves (it calls revalidatePath); the hour is a safety net.
export const revalidate = 3600;

export default function Page() {
    return <HomePage lang="en" />;
}
