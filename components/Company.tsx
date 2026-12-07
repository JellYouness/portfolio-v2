import Image from 'next/image';

// Companies I worked at. Drop the logo in public/images/companies/ and set `logo`; until then an initials tile shows.
// SBS and CyberScale logos have neutral file names so image search cannot match them (see unindexed below).
const companies: Record<string, { logo?: string }> = {
    'SBS Data Factory': { logo: '/images/companies/emp-1.png' },
    SMIAfrica: { logo: '/images/companies/smiafrica.png' },
    CyberScale: { logo: '/images/companies/emp-2.png' },
    CBI: { logo: '/images/companies/cbi.png' },
    'IS-TECH': {},
    'Palmeraie Country Club': { logo: '/images/companies/palmeraie.png' }
};

const initials = (name: string) =>
    name
        .split(/[\s-]+/)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

// Names kept out of search results (owner's choice). They render through CSS (::after, see globals.css), so the
// name is visible to people but is not page text for crawlers; data-nosnippet also keeps it out of Google snippets.
const unindexed = ['SBS Data Factory', 'CyberScale'];
const Name = ({ name }: { name: string }) =>
    unindexed.includes(name) ? <span data-nosnippet data-org={name} className="org-name" /> : <>{name}</>;

// Free text with any unindexed company name masked, e.g. a resume summary that mentions the employer.
export const Masked = ({ text }: { text: string }) => (
    <>{text.split(new RegExp(`(${unindexed.join('|')})`)).map((part, i) => (unindexed.includes(part) ? <Name key={i} name={part} /> : part))}</>
);

// Logo + name for a known company; any other name (Self-employed, a hackathon...) renders as plain text.
export const Company = ({ name, size = 'h-5 w-5 text-[9px]' }: { name: string; size?: string }) => {
    const c = companies[name];
    if (!c) return <Masked text={name} />;
    return (
        <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">
            {c.logo ? (
                <Image src={c.logo} alt="" width={40} height={40} className={`${size} shrink-0 rounded object-contain`} />
            ) : (
                <span
                    aria-hidden
                    className={`${size} inline-flex shrink-0 items-center justify-center rounded bg-gray-900 font-bold leading-none text-white dark:bg-white dark:text-gray-900`}
                >
                    {initials(name)}
                </span>
            )}
            <Name name={name} />
        </span>
    );
};

// "Built at CyberScale" -> "Built at [logo] CyberScale".
export const Credit = ({ text, size }: { text: string; size?: string }) => {
    const name = Object.keys(companies).find((n) => text.includes(n));
    if (!name) return <Masked text={text} />;
    const i = text.indexOf(name);
    return (
        <>
            <Masked text={text.slice(0, i)} />
            <Company name={name} size={size} />
            <Masked text={text.slice(i + name.length)} />
        </>
    );
};
