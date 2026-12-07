import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Techs from '@/components/Techs';
import { getProjects, getSkills } from '@/lib/db';
import { skillGroups } from '@/lib/marks';

// Static until the dashboard saves (it calls revalidatePath); the hour is a safety net.
export const revalidate = 3600;

const page = async () => {
    const [projects, skills] = await Promise.all([getProjects(), getSkills()]);
    return (
        <main>
            <Hero />
            <About />
            <Projects projects={projects} />
            <Techs groups={skillGroups(skills)} />
            <Contact />
            <Footer />
            {
                // TODO: Add a poppup for the github star
            }
        </main>
    );
};

export default page;
