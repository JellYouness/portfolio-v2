import Image from 'next/image';
import Link from 'next/link';
import SlideUp from '@/utils/SlideUp';
import { Company } from './Company';
import { Stroke } from './Doodle';
import { hand } from './hand';
import Process from './Process';
import Services from './Services';
import { localPath, tr, type Lang } from '@/lib/i18n';

const Heading = ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-4xl sm:text-5xl font-semibold text-center [text-wrap:balance]">
        <span className="border-b-4 border-primary-main">{children}</span>
    </h2>
);

const About = ({ lang }: { lang: Lang }) => {
    const t = (s: string) => tr(lang, s);
    return (
        <section id="About" className="w-11/12 max-w-6xl mx-auto pt-24 pb-10">
            <Heading>{t('What I can build for you')}</Heading>
            <p className="mt-6 text-lg text-center text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
                {t('One developer from the first call to launch day, so nothing gets lost between a designer, an agency and a hosting company.')}
            </p>

            <Services />

            <div className="mt-28">
                <Heading>{t('How a project runs')}</Heading>
                <Process />
            </div>

            <SlideUp>
                <div className="mt-32 grid items-center gap-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
                    {/* photo with a hand-written note, in the hero's doodle voice */}
                    <div className="relative mx-auto w-60 sm:w-72">
                        <Image
                            src="/jellyouness.webp"
                            width={288}
                            height={288}
                            className="aspect-square w-full rounded-full border-4 border-gray-900 bg-primary-main object-cover dark:border-white"
                            alt="Youness Jellouli"
                        />
                        <span
                            aria-hidden
                            className={`${hand.className} pointer-events-none absolute -right-6 -top-10 flex select-none flex-col items-start text-3xl text-gray-600 dark:text-gray-300 sm:-right-14`}
                        >
                            <span className="rotate-[5deg]">{t("that's me")}</span>
                            <svg viewBox="0 0 80 60" className="ml-1 h-12 w-14 text-primary-main">
                                <Stroke d="M 70 6 C 50 6, 30 22, 14 48" delay={0.3} width={2.5} />
                                <Stroke d="M 27 45 L 14 48 L 12 34" delay={0.6} width={2.5} />
                            </svg>
                        </span>
                    </div>

                    <div className="text-center md:text-left">
                        <h2 className="text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
                            {t("Hi, I'm")} <span className="border-b-4 border-primary-main">Youness</span>.
                        </h2>
                        <div className="mx-auto mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-gray-600 dark:text-gray-300 md:mx-0">
                            <p>
                                {t('A full-stack developer and Tech Lead in Casablanca. I take a product from the first spec to production: architecture, backend, interface, deployment, and the talks with the client along the way.')}
                            </p>
                            <p>
                                {t("Since 2022 I've freelanced for clubs, hotels, small businesses and founders in Morocco and France. You talk to the person who writes the code, so nothing gets lost in a handoff.")}
                            </p>
                        </div>

                        <dl className="mx-auto mt-8 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-left md:mx-0">
                            {[
                                [t('Day job'), <Company key="c" name="SBS Data Factory" />],
                                [t('Freelance'), t('since 2022')],
                                [t('Based in'), t('Casablanca, Morocco')],
                                [t('Stack'), 'TypeScript, Next.js, NestJS, Laravel, PostgreSQL']
                            ].map(([k, val]) => (
                                <div key={k as string} className="contents">
                                    <dt className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 pt-0.5">{k}</dt>
                                    <dd className="font-medium">{val}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:justify-start">
                            <Link href="#Contact" className="btn">
                                {t('Tell me your idea')}
                            </Link>
                            <Link href={localPath(lang, '/resume')} className="font-medium underline decoration-primary-main decoration-2 underline-offset-4 hover:text-primary-main">
                                {t('Read my CV')}
                            </Link>
                            <a
                                href="https://www.linkedin.com/in/youness-jellouli/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium underline decoration-primary-main decoration-2 underline-offset-4 hover:text-primary-main"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </div>
                </div>
            </SlideUp>
        </section>
    );
};

export default About;
