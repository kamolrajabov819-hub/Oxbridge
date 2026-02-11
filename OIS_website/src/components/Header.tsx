import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { MegaMenu } from './MegaMenu';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Header = () => {
  const { t } = useTranslation();

  return (
    <header className="py-4 px-4 border-b border-border/50">
      <div className="container max-w-6xl mx-auto flex items-center justify-between gap-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-shrink-0"
        >
          <Link to="/" className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-lg sm:text-xl">O</span>
            </div>
            <span className="font-serif text-lg sm:text-xl font-semibold text-foreground">
              Oxbridge
            </span>
          </Link>
        </motion.div>

        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-1 sm:gap-2"
        >
          <LanguageSwitcher />
          <MegaMenu />
          
          <Link 
            to="/book-tour"
            className="hidden sm:block px-4 py-2 bg-secondary-500 text-neutral-white text-sm font-medium rounded-lg hover:bg-secondary-400 transition-colors"
          >
            {t('common.bookTour')}
          </Link>
          
          {/* Mobile: Icon-only Book Tour button */}
          <Link 
            to="/book-tour"
            className="sm:hidden p-2 bg-secondary-500 text-neutral-white rounded-lg hover:bg-secondary-400 transition-colors"
            aria-label={t('common.bookTour')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </Link>
        </motion.nav>
      </div>
    </header>
  );
};
