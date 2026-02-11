import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbTrailProps {
  items: BreadcrumbItem[];
  /** Use 'light' over dark/image backgrounds, 'dark' over light backgrounds */
  variant?: 'light' | 'dark';
  className?: string;
}

export const BreadcrumbTrail = ({ items, variant = 'light', className = '' }: BreadcrumbTrailProps) => {
  const { t } = useTranslation();

  const colors = {
    light: {
      base: 'text-white/60',
      hover: 'hover:text-white/90',
      active: 'text-white',
      separator: 'text-white/40',
    },
    dark: {
      base: 'text-muted-foreground',
      hover: 'hover:text-foreground',
      active: 'text-foreground',
      separator: 'text-border',
    },
  };

  const c = colors[variant];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      aria-label="Breadcrumb"
      className={className}
    >
      <ol className="flex items-center gap-1.5 text-sm flex-wrap">
        <li>
          <Link to="/" className={`${c.base} ${c.hover} transition-colors`}>
            {t('nav.home')}
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              <ChevronRight className={`w-3.5 h-3.5 ${c.separator}`} />
              {isLast ? (
                <span className={`${c.active} font-medium`}>{item.label}</span>
              ) : (
                <Link to={item.href} className={`${c.base} ${c.hover} transition-colors`}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </motion.nav>
  );
};
