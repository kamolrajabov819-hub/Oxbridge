import { useTranslation } from 'react-i18next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/layout/Footer';
import { InteriorHero } from '@/components/content/InteriorHero';
import { FadeIn } from '@/components/animations/FadeIn';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();

  const campuses = [
    {
      nameKey: 'contact.campus1Name',
      addressKey: 'contact.campus1Address',
      phoneKey: 'contact.campus1Phone',
      emailKey: 'contact.campus1Email',
      hoursKey: 'contact.campus1Hours',
    },
    {
      nameKey: 'contact.campus2Name',
      addressKey: 'contact.campus2Address',
      phoneKey: 'contact.campus2Phone',
      emailKey: 'contact.campus2Email',
      hoursKey: 'contact.campus2Hours',
    },
  ];

  const departments = [
    { nameKey: 'contact.dept1Name', emailKey: 'contact.dept1Email', descKey: 'contact.dept1Desc' },
    { nameKey: 'contact.dept2Name', emailKey: 'contact.dept2Email', descKey: 'contact.dept2Desc' },
    { nameKey: 'contact.dept3Name', emailKey: 'contact.dept3Email', descKey: 'contact.dept3Desc' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <InteriorHero
        title={t('contact.pageTitle')}
        subtitle={t('contact.pageSubtitle')}
        breadcrumb={[{ label: t('contact.pageTitle'), href: '/contact' }]}
        backgroundVariant="primary"
      />

      <div className="container max-w-6xl mx-auto px-4 py-12 md:py-16">
        {/* Campus Cards */}
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
            {t('contact.campusesTitle')}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {campuses.map((campus, i) => (
              <div key={i} className="p-8 rounded-2xl bg-card border border-border space-y-4">
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {t(campus.nameKey)}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3 text-muted-foreground">
                    <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span>{t(campus.addressKey)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{t(campus.phoneKey)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{t(campus.emailKey)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{t(campus.hoursKey)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Departments */}
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
            {t('contact.departmentsTitle')}
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {departments.map((dept, i) => (
              <div key={i} className="p-6 rounded-xl bg-secondary/30 border border-border text-center">
                <MessageCircle className="w-6 h-6 mx-auto mb-3 text-accent" />
                <h3 className="font-medium text-foreground mb-1">{t(dept.nameKey)}</h3>
                <p className="text-sm text-muted-foreground mb-2">{t(dept.descKey)}</p>
                <a href={`mailto:${t(dept.emailKey)}`} className="text-sm font-medium text-primary hover:underline">
                  {t(dept.emailKey)}
                </a>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Quick Contact CTA */}
        <FadeIn>
          <div className="p-8 md:p-12 rounded-2xl bg-primary text-primary-foreground text-center">
            <h2 className="font-serif text-2xl md:text-3xl mb-4">{t('contact.ctaTitle')}</h2>
            <p className="mb-6 opacity-80 max-w-lg mx-auto">{t('contact.ctaDescription')}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/998901234567"
                className="px-6 py-3 bg-background text-foreground font-medium rounded-lg hover:opacity-90 transition-opacity"
              >
                {t('contact.whatsapp')}
              </a>
              <a
                href="tel:+998712345678"
                className="px-6 py-3 border border-primary-foreground/30 text-primary-foreground font-medium rounded-lg hover:bg-primary-foreground/10 transition-colors"
              >
                {t('contact.callUs')}
              </a>
            </div>
          </div>
        </FadeIn>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
