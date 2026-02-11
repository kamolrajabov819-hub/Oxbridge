import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { X, Menu } from 'lucide-react';

const menuSections = [
  {
    titleKey: 'nav.programs',
    links: [
      { labelKey: 'nav.earlyYears', to: '/early-years' },
      { labelKey: 'nav.primary', to: '/primary' },
      { labelKey: 'nav.highSchool', to: '/high-school' },
    ],
  },
  {
    titleKey: 'nav.about',
    links: [
      { labelKey: 'nav.ourApproach', to: '/our-approach' },
      { labelKey: 'nav.ourTeam', to: '/our-team' },
    ],
  },
  {
    titleKey: 'nav.campus',
    links: [
      { labelKey: 'nav.mirzoCampus', to: '/campus/mirzo-ulugbek' },
      { labelKey: 'nav.yashnobodCampus', to: '/campus/yashnobod' },
    ],
  },
  {
    titleKey: 'nav.admissions',
    links: [
      { labelKey: 'nav.howToApply', to: '/how-to-apply' },
      { labelKey: 'nav.tuitionFees', to: '/tuition-fees' },
      { labelKey: 'nav.graduates', to: '/graduates' },
    ],
  },
  {
    titleKey: 'nav.more',
    links: [
      { labelKey: 'nav.careers', to: '/careers' },
      { labelKey: 'nav.contact', to: '/contact' },
    ],
  },
];

export const MegaMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      {/* Menu Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
        <span className="hidden sm:inline">Menu</span>
      </button>

      {/* Full-page Mega Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background"
          >
            {/* Header with close button */}
            <div className="absolute top-0 left-0 right-0 py-6 px-4">
              <div className="container max-w-6xl mx-auto flex items-center justify-between">
                <Link 
                  to="/" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-serif font-bold text-xl">O</span>
                  </div>
                  <span className="font-serif text-xl font-semibold text-foreground">
                    Oxbridge
                  </span>
                </Link>

                <button
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </div>

            {/* Menu Content */}
            <div className="h-full flex items-center justify-center pt-20 pb-32 px-4 overflow-auto">
              <div className="container max-w-5xl mx-auto">
                <motion.div 
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.1,
                      },
                    },
                  }}
                >
                  {menuSections.map((section) => (
                    <motion.div
                      key={section.titleKey}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                    >
                      <h3 className="font-serif text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">
                        {t(section.titleKey)}
                      </h3>
                      <ul className="space-y-3">
                        {section.links.map((link) => (
                          <li key={link.to}>
                            <Link
                              to={link.to}
                              onClick={() => setIsOpen(false)}
                              className="text-muted-foreground hover:text-primary transition-colors text-base block py-1"
                            >
                              {t(link.labelKey)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Bottom section with CTA */}
                <motion.div 
                  className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  <p className="text-muted-foreground text-center sm:text-left">
                    {t('hero.tagline')}
                  </p>
                  <Link
                    to="/book-tour"
                    onClick={() => setIsOpen(false)}
                    className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity"
                  >
                    {t('common.bookTour')}
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
