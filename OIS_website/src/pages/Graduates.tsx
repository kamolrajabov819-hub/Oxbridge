import { useTranslation } from 'react-i18next';
import { ContentPageLayout } from '@/components/content/ContentPageLayout';
import { ContentSection } from '@/components/content/ContentSection';
import { SectionCTA } from '@/components/content/SectionCTA';
import { FadeIn } from '@/components/animations/FadeIn';
import { GraduationCap, Globe, Award, TrendingUp, Calendar } from 'lucide-react';

const Graduates = () => {
  const { t } = useTranslation();

  const stats = [
    { icon: GraduationCap, valueKey: 'graduates.stat1Value', labelKey: 'graduates.stat1Label' },
    { icon: Globe, valueKey: 'graduates.stat2Value', labelKey: 'graduates.stat2Label' },
    { icon: Award, valueKey: 'graduates.stat3Value', labelKey: 'graduates.stat3Label' },
    { icon: TrendingUp, valueKey: 'graduates.stat4Value', labelKey: 'graduates.stat4Label' },
  ];

  const universities = [
    'graduates.uni1', 'graduates.uni2', 'graduates.uni3',
    'graduates.uni4', 'graduates.uni5', 'graduates.uni6',
    'graduates.uni7', 'graduates.uni8',
  ];

  const testimonials = [
    { nameKey: 'graduates.testimonial1Name', yearKey: 'graduates.testimonial1Year', quoteKey: 'graduates.testimonial1Quote', uniKey: 'graduates.testimonial1Uni' },
    { nameKey: 'graduates.testimonial2Name', yearKey: 'graduates.testimonial2Year', quoteKey: 'graduates.testimonial2Quote', uniKey: 'graduates.testimonial2Uni' },
    { nameKey: 'graduates.testimonial3Name', yearKey: 'graduates.testimonial3Year', quoteKey: 'graduates.testimonial3Quote', uniKey: 'graduates.testimonial3Uni' },
  ];

  const sidebarItems = [
    { id: 'outcomes', label: t('graduates.outcomesTitle') },
    { id: 'universities', label: t('graduates.universitiesTitle') },
    { id: 'alumni', label: t('graduates.alumniTitle') },
    { id: 'network', label: t('graduates.networkTitle') },
  ];

  return (
    <ContentPageLayout
      title={t('graduates.pageTitle')}
      subtitle={t('graduates.pageSubtitle')}
      breadcrumb={[{ label: t('graduates.pageTitle'), href: '/graduates' }]}
      backgroundVariant="cool"
      sidebarItems={sidebarItems}
    >
      {/* Stats */}
      <section id="outcomes" className="scroll-mt-24">
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
            {t('graduates.outcomesTitle')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-6 rounded-xl bg-card border border-border">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <div className="font-serif text-3xl font-bold text-foreground mb-1">
                  {t(stat.valueKey)}
                </div>
                <div className="text-sm text-muted-foreground">{t(stat.labelKey)}</div>
              </div>
            ))}
          </div>
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p>{t('graduates.outcomesDescription')}</p>
          </div>
        </FadeIn>
      </section>

      {/* Universities */}
      <section id="universities" className="scroll-mt-24">
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6">
            {t('graduates.universitiesTitle')}
          </h2>
          <p className="text-muted-foreground mb-8">{t('graduates.universitiesDescription')}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {universities.map((uniKey, i) => (
              <div key={i} className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                <span className="text-sm font-medium text-foreground">{t(uniKey)}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Alumni Testimonials */}
      <section id="alumni" className="scroll-mt-24">
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
            {t('graduates.alumniTitle')}
          </h2>
          <div className="space-y-6">
            {testimonials.map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-card border border-border">
                <p className="text-muted-foreground italic mb-4">"{t(item.quoteKey)}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{t(item.nameKey)}</div>
                    <div className="text-sm text-muted-foreground">
                      {t(item.uniKey)} • {t(item.yearKey)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Alumni Network */}
      <ContentSection id="network" title={t('graduates.networkTitle')}>
        <p>{t('graduates.networkDescription')}</p>
      </ContentSection>

      <SectionCTA
        title={t('graduates.ctaTitle')}
        description={t('graduates.ctaDescription')}
        primaryAction={{ label: t('common.bookTour'), href: '/book-tour', icon: Calendar }}
        secondaryAction={{ label: t('common.applyNow'), href: '/how-to-apply' }}
        variant="default"
      />
    </ContentPageLayout>
  );
};

export default Graduates;
