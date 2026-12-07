'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { Stroke } from './Doodle';
import { hand } from './hand';
import { useT } from './LangProvider';

const Note = ({ children, delay, className }: { children: React.ReactNode; delay: number; className: string }) => {
    const reduce = useReducedMotion();
    return (
        <motion.span
            aria-hidden
            className={`${hand.className} pointer-events-none absolute flex select-none flex-col text-3xl font-medium leading-none text-gray-600 dark:text-gray-300 sm:text-4xl ${className}`}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </motion.span>
    );
};

const Hero = () => {
    const { t } = useT();
    return (
        <section id="Home" className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 pt-24">
            <div className="flex flex-col items-center gap-14 text-center">
                <h1 className="text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance] sm:text-7xl lg:text-8xl">
                    {t('Turn your')}{' '}
                    <span className="relative inline-block">
                        {t('ideas')}
                        {/* scribbled circle around "ideas" */}
                        <svg
                            aria-hidden
                            viewBox="0 0 300 120"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute -left-[11%] -top-[24%] h-[140%] w-[122%] text-primary-main"
                        >
                            {/* hugs the word without crossing it: word box is x 27–273, y 21–106 in this viewBox */}
                            <Stroke d="M 70 114 C 22 112, 4 90, 5 60 C 6 24, 24 6, 90 4 C 160 1, 225 2, 260 12 C 290 22, 298 44, 296 64 C 293 96, 262 114, 200 116 C 150 118, 100 118, 54 112 C 26 106, 12 94, 16 78" delay={0.35} />
                        </svg>

                        <Note delay={0.8} className="-left-24 -top-16 items-end sm:-left-36 sm:-top-24">
                            <span className="-rotate-6">{t('even crazy ones')}</span>
                            <svg viewBox="0 0 80 60" className="mr-2 h-10 w-12 text-primary-main sm:h-14 sm:w-16">
                                <Stroke d="M 6 8 C 32 4, 56 20, 70 50" delay={1} width={2.5} />
                                <Stroke d="M 57 45 L 70 50 L 73 36" delay={1.3} width={2.5} />
                            </svg>
                        </Note>

                        <Note delay={1.2} className="-right-40 -top-24 hidden items-start sm:flex">
                            <span className="rotate-[5deg]">{t('half-baked ones')}</span>
                            <svg viewBox="0 0 80 60" className="ml-2 h-14 w-16 text-primary-main">
                                <Stroke d="M 74 8 C 48 4, 24 20, 10 50" delay={1.4} width={2.5} />
                                <Stroke d="M 23 45 L 10 50 L 7 36" delay={1.7} width={2.5} />
                            </svg>
                        </Note>
                    </span>
                    <br />
                    {t('into')}{' '}
                    <span className="relative inline-block">
                        {t('real')}
                        {/* squiggle under "real" */}
                        <svg
                            aria-hidden
                            viewBox="0 0 400 24"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute -bottom-3 left-0 h-4 w-full text-primary-main sm:-bottom-4 sm:h-5"
                        >
                            <Stroke d="M 4 14 C 60 4, 110 22, 170 12 C 230 3, 290 20, 396 8" delay={1.9} width={4} />
                        </svg>
                    </span>{' '}
                    <span className="relative inline-block">
                        {t('products.')}

                        {/* "products" fans out into what they bring: sales, money, time */}
                        <Note delay={2.2} className="left-full top-0 ml-1 hidden !flex-row items-center sm:flex">
                            <svg viewBox="0 0 56 120" className="h-[116px] w-12 text-primary-main lg:h-[140px] lg:w-14">
                                <Stroke d="M 4 60 C 20 58, 30 20, 50 16" delay={2.2} width={2.5} />
                                <Stroke d="M 40 11 L 50 16 L 43 25" delay={2.5} width={2.5} />
                                <Stroke d="M 4 60 C 20 62, 34 58, 50 60" delay={2.3} width={2.5} />
                                <Stroke d="M 41 53 L 50 60 L 41 67" delay={2.6} width={2.5} />
                                <Stroke d="M 4 60 C 20 62, 30 100, 50 104" delay={2.4} width={2.5} />
                                <Stroke d="M 43 95 L 50 104 L 40 109" delay={2.7} width={2.5} />
                            </svg>
                            <span className="flex flex-col gap-1">
                                {/* sales going up */}
                                <svg viewBox="0 0 60 60" className="h-9 w-9 lg:h-11 lg:w-11">
                                    <Stroke d="M 6 50 L 22 32 L 34 40 L 54 12" delay={2.8} width={3} />
                                    <Stroke d="M 40 11 L 54 12 L 54 26" delay={3.1} width={3} />
                                </svg>
                                {/* money */}
                                <svg viewBox="0 0 60 60" className="h-9 w-9 lg:h-11 lg:w-11">
                                    <Stroke d="M 5 15 C 20 13, 40 12, 55 14 L 56 46 C 40 47, 20 48, 4 46 Z" delay={2.9} width={2.5} />
                                    <Stroke d="M 36 23 C 33 19, 25 20, 25 26 C 25 31, 35 29, 35 35 C 35 41, 26 41, 23 37" delay={3.2} width={2.5} />
                                    <Stroke d="M 30 18 L 30 43" delay={3.4} width={2.5} />
                                </svg>
                                {/* time saved */}
                                <svg viewBox="0 0 60 60" className="h-9 w-9 lg:h-11 lg:w-11">
                                    <Stroke d="M 32 8 C 48 9, 55 21, 54 32 C 53 45, 42 54, 29 53 C 15 52, 6 41, 7 28 C 8 16, 18 7, 34 10" delay={3} width={2.5} />
                                    <Stroke d="M 30 18 L 30 31 L 40 37" delay={3.3} width={2.5} />
                                </svg>
                            </span>
                        </Note>
                    </span>
                </h1>

                <p className="-mt-4 max-w-xl text-lg leading-relaxed text-gray-600 [text-wrap:balance] dark:text-gray-300 sm:text-xl">
                    {t('I design, build and launch websites, web apps and Shopify stores, from the first sketch to the live product.')}
                </p>

                <div className="flex flex-col items-center gap-3">
                    <Link href="#Contact" className="btn text-lg">
                        {t('Tell me your idea')}
                    </Link>
                    <span className={`${hand.className} -rotate-2 text-2xl text-gray-600 dark:text-gray-300`}>
                        {t('even the 3am napkin ones')}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Hero;
