import Image from 'next/image';
import Link from 'next/link';
import SlideUp from '@/utils/SlideUp';
import Process from './Process';
import Services from './Services';

const Heading = ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-4xl sm:text-5xl font-semibold text-center [text-wrap:balance]">
        <span className="border-b-4 border-primary-main">{children}</span>
    </h2>
);

const About = () => {
    return (
        <section id="About" className="w-11/12 max-w-6xl mx-auto pt-24 pb-10">
            <Heading>What I can build for you</Heading>
            <p className="mt-6 text-lg text-center text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
                One developer from the first call to launch day, so nothing gets lost between a designer, an agency and a hosting company.
            </p>

            <Services />

            <div className="mt-28">
                <Heading>How a project runs</Heading>
                <Process />
            </div>

            <SlideUp>
                <div className="mt-28 flex flex-col items-center gap-6 md:gap-4 mx-auto">
                    <Image
                        src="/jellyouness.png"
                        width={208}
                        height={208}
                        className="w-52 h-52 rounded-full bg-primary-main border-4 border-gray-900 dark:border-white"
                        alt="Youness Jellouli"
                    />
                    <p className="text-xl font-bold text-primary-main border-b-2 border-primary-main">Who&apos;s this guy?</p>
                    <p className="text-base md:text-lg w-full md:w-8/12 text-center">
                        I&apos;m Youness Jellouli, a full-stack developer and Tech Lead in Casablanca. I design, build and launch the whole
                        product: interface, backend, database and hosting. Freelancing for clients in Morocco and abroad since 2022.
                    </p>
                    <Link href="#Contact" className="border-b-2 border-dashed border-primary-main hover:text-primary-main">
                        Let&apos;s make something special.
                    </Link>
                </div>
            </SlideUp>
        </section>
    );
};

export default About;
