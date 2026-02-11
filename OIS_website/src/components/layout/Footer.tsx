import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';
import { FadeIn } from '@/components/animations/FadeIn';

const footerNavigation = {
  programs: [
    { labelKey: 'nav.earlyYears', to: '/early-years' },
    { labelKey: 'nav.primary', to: '/primary' },
    { labelKey: 'nav.highSchool', to: '/high-school' },
  ],
  about: [
    { labelKey: 'nav.ourApproach', to: '/our-approach' },
    { labelKey: 'nav.ourTeam', to: '/our-team' },
  ],
  admissions: [
    { labelKey: 'nav.howToApply', to: '/how-to-apply' },
    { labelKey: 'nav.tuitionFees', to: '/tuition-fees' },
    { label: 'Book a Tour', to: '/book-tour' },
  ],
  campuses: [
    { labelKey: 'nav.mirzoCampus', to: '/campus/mirzo-ulugbek' },
    { labelKey: 'nav.yashnobodCampus', to: '/campus/yashnobod' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/oxbridgeschool', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/oxbridgeschool', label: 'Instagram' },
  { icon: Youtube, href: 'https://youtube.com/oxbridgeschool', label: 'YouTube' },
  { icon: Linkedin, href: 'https://linkedin.com/company/oxbridgeschool', label: 'LinkedIn' },
];

const campusContacts = [
  {
    name: 'Mirzo-Ulugbek Campus',
    address: '15 Mirzo Ulugbek Street, Tashkent',
    phone: '+998 71 123 4567',
  },
  {
    name: 'Yashnobod Campus',
    address: '42 Yashnobod Avenue, Tashkent',
    phone: '+998 71 987 6543',
  },
];

export const Footer = () => {
  const { t } = useTranslation();

  const renderNavLink = (link: { labelKey?: string; label?: string; to: string }) => (
    <li key={link.to}>
      <Link
        to={link.to}
        className="text-muted-foreground hover:text-foreground transition-colors text-sm"
      >
        {link.labelKey ? t(link.labelKey) : link.label}
      </Link>
    </li>
  );

  return (
    <footer className="bg-primary-800 border-t border-neutral-700">
      {/* Main Footer Content */}
      <div className="container max-w-6xl mx-auto px-4 py-12 md:py-16">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-6">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-secondary-500 flex items-center justify-center">
                  <span className="text-neutral-white font-serif font-bold text-xl">O</span>
                </div>
                <span className="font-serif text-xl font-semibold text-neutral-white">
                  Oxbridge
                </span>
              </Link>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6 max-w-xs">
                {t('footer.tagline')}
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-primary-700 flex items-center justify-center text-neutral-400 hover:bg-secondary-500 hover:text-neutral-white transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Programs */}
            <div>
              <h4 className="font-semibold text-neutral-white mb-4">{t('nav.programs')}</h4>
              <ul className="space-y-2.5">
                {footerNavigation.programs.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-neutral-400 hover:text-neutral-white transition-colors text-sm"
                    >
                      {link.labelKey ? t(link.labelKey) : link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* About */}
            <div>
              <h4 className="font-semibold text-neutral-white mb-4">{t('nav.about')}</h4>
              <ul className="space-y-2.5">
                {footerNavigation.about.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-neutral-400 hover:text-neutral-white transition-colors text-sm"
                    >
                      {link.labelKey ? t(link.labelKey) : link.label}
                    </Link>
                  </li>
                ))}
                {footerNavigation.campuses.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-neutral-400 hover:text-neutral-white transition-colors text-sm"
                    >
                      {link.labelKey ? t(link.labelKey) : link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admissions */}
            <div>
              <h4 className="font-semibold text-neutral-white mb-4">{t('nav.admissions')}</h4>
              <ul className="space-y-2.5">
                {footerNavigation.admissions.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-neutral-400 hover:text-neutral-white transition-colors text-sm"
                    >
                      {link.labelKey ? t(link.labelKey) : link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-neutral-white mb-4">{t('footer.contact')}</h4>
              <ul className="space-y-4">
                {campusContacts.map((campus) => (
                  <li key={campus.name} className="text-sm">
                    <p className="font-medium text-neutral-white mb-1">{campus.name}</p>
                    <p className="text-neutral-400 flex items-start gap-2 mb-1">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-accent-300" />
                      <span>{campus.address}</span>
                    </p>
                    <p className="text-neutral-400 flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 flex-shrink-0 text-accent-300" />
                      <a href={`tel:${campus.phone.replace(/\s/g, '')}`} className="hover:text-neutral-white transition-colors">
                        {campus.phone}
                      </a>
                    </p>
                  </li>
                ))}
                <li className="text-sm">
                  <p className="text-neutral-400 flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 flex-shrink-0 text-accent-300" />
                    <a href="mailto:admissions@oxbridge.uz" className="hover:text-neutral-white transition-colors">
                      admissions@oxbridge.uz
                    </a>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Trust Bar - Accreditations */}
      <div className="border-t border-neutral-700 bg-primary-900/50">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <div className="w-10 h-10 rounded bg-primary-700 flex items-center justify-center font-bold text-xs text-accent-300">IB</div>
              <span>{t('footer.ibWorldSchool')}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <div className="w-10 h-10 rounded bg-primary-700 flex items-center justify-center font-bold text-xs text-accent-300">CIS</div>
              <span>{t('footer.cisAccredited')}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <div className="w-10 h-10 rounded bg-primary-700 flex items-center justify-center font-bold text-xs text-accent-300">CA</div>
              <span>{t('footer.cambridgeAssociate')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-700 bg-primary-900">
        <div className="container max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
            <p>{t('common.copyright')}</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-neutral-white transition-colors">{t('footer.privacyPolicy')}</Link>
              <Link to="/terms" className="hover:text-neutral-white transition-colors">{t('footer.termsOfUse')}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
