import { useState, useEffect, useRef, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Phone, Send, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

// ForwardRef wrapper for motion.div inside Link/a
const ActionButton = forwardRef<HTMLDivElement, { className: string; children: React.ReactNode }>(
  ({ className, children }, ref) => (
    <div ref={ref} className={className}>{children}</div>
  )
);
ActionButton.displayName = 'ActionButton';

const MotionActionButton = motion.create(ActionButton);

export const FloatingCTA = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const footerRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero (~600px)
      const pastHero = window.scrollY > 600;

      // Hide when footer CTA is visible
      const footerCTA = document.querySelector('section.py-20.bg-primary');
      if (footerCTA) {
        const rect = footerCTA.getBoundingClientRect();
        footerRef.current = rect.top < window.innerHeight && rect.bottom > 0;
      }

      setVisible(pastHero && !footerRef.current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close expanded menu when clicking outside
  useEffect(() => {
    if (!expanded) return;
    const close = () => setExpanded(false);
    const timer = setTimeout(() => document.addEventListener('click', close), 0);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', close);
    };
  }, [expanded]);

  const actions = [
    {
      icon: Calendar,
      label: t('common.bookTour'),
      href: '/book-tour',
      isRoute: true,
      accent: true,
    },
    {
      icon: Phone,
      label: t('contact.callUs'),
      href: 'tel:+998712345678',
      isRoute: false,
      accent: false,
    },
    {
      icon: Send,
      label: 'Telegram',
      href: 'https://t.me/oxbridge_school',
      isRoute: false,
      accent: false,
    },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed z-40 bottom-6 right-6 sm:bottom-8 sm:right-8 max-sm:right-auto max-sm:left-1/2 max-sm:-translate-x-1/2"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Desktop: always show all 3 buttons */}
          <div className="hidden sm:flex flex-col gap-2 items-end">
            {actions.map((action) => {
              const inner = (
                <MotionActionButton
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full shadow-md backdrop-blur-sm transition-colors ${
                    action.accent
                      ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                      : 'bg-card/95 text-foreground border border-border hover:bg-secondary'
                  }`}
                >
                  <action.icon className="w-4 h-4" />
                  <span className="text-sm font-medium whitespace-nowrap">{action.label}</span>
                </MotionActionButton>
              );

              return action.isRoute ? (
                <Link key={action.label} to={action.href}>{inner}</Link>
              ) : (
                <a key={action.label} href={action.href} target={action.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{inner}</a>
              );
            })}
          </div>

          {/* Mobile: collapsed FAB that expands */}
          <div className="sm:hidden">
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2 mb-3 bg-card/95 backdrop-blur-sm border border-border rounded-full px-2 py-1.5 shadow-lg"
                >
                  {actions.map((action) => {
                    const inner = (
                      <div
                        className={`p-3 rounded-full active:opacity-80 transition-opacity ${
                          action.accent
                            ? 'bg-accent text-accent-foreground'
                            : 'text-foreground hover:bg-secondary'
                        }`}
                      >
                        <action.icon className="w-5 h-5" />
                      </div>
                    );

                    return action.isRoute ? (
                      <Link key={action.label} to={action.href}>{inner}</Link>
                    ) : (
                      <a key={action.label} href={action.href} target={action.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{inner}</a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setExpanded((prev) => !prev)}
              className={`mx-auto flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-colors active:opacity-80 ${
                expanded
                  ? 'bg-muted text-muted-foreground'
                  : 'bg-accent text-accent-foreground'
              }`}
              aria-label="Quick actions"
            >
              {expanded ? <X className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
