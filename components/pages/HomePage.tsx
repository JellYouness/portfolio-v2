import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Techs from '@/components/Techs';
import { getProjects, getSkills, localizeProject } from '@/lib/db';
import { tr, type Lang } from '@/lib/i18n';
import { skillGroups } from '@/lib/marks';

// Rendered by app/(en)/page.tsx and app/fr/page.tsx.
export const HomePage = async ({ lang }: { lang: Lang }) => {
    const [projects, skills] = await Promise.all([getProjects(), getSkills()]);
    return (
        <main>
            <Hero />
            <About lang={lang} />
            <Projects projects={projects.map((p) => localizeProject(p, lang))} />
            <Techs groups={skillGroups(skills).map((g) => ({ ...g, label: tr(lang, g.title) }))} />
            <Contact />
            <Footer lang={lang} />
        </main>
    );
};
