import type { Lang } from '@/lib/i18n';

const Footer = ({ lang = 'en' }: { lang?: Lang }) => (
    <footer>
        <div className="container mx-auto py-4">
            <p className="text-center text-sm">
                © {new Date().getFullYear()} <span className="text-primary-main">Youness JELLOULI</span>. {lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
            </p>
        </div>
    </footer>
);

export default Footer;
