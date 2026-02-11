import { useTranslation } from 'react-i18next';
import { ContentPageLayout } from '@/components/content/ContentPageLayout';
import { ContentSection } from '@/components/content/ContentSection';
import { CalloutBox } from '@/components/content/CalloutBox';
import { SectionCTA } from '@/components/content/SectionCTA';
import { FadeIn } from '@/components/animations/FadeIn';
import { Briefcase, Heart, BookOpen, Users, Mail } from 'lucide-react';

const Careers = () => {
  const { t } = useTranslation();

  const benefits = [
    { icon: Heart, titleKey: 'careers.benefit1Title', descKey: 'careers.benefit1Desc' },
    { icon: BookOpen, titleKey: 'careers.benefit2Title', descKey: 'careers.benefit2Desc' },
    { icon: Users, titleKey: 'careers.benefit3Title', descKey: 'careers.benefit3Desc' },
    { icon: Briefcase, titleKey: 'careers.benefit4Title', descKey: 'careers.benefit4Desc' },
  ];

  const openings = [
    { titleKey: 'careers.job1Title', deptKey: 'careers.job1Dept', typeKey: 'careers.job1Type' },
    { titleKey: 'careers.job2Title', deptKey: 'careers.job2Dept', typeKey: 'careers.job2Type' },
    { titleKey: 'careers.job3Title', deptKey: 'careers.job3Dept', typeKey: 'careers.job3Type' },
    { titleKey: 'careers.job4Title', deptKey: 'careers.job4Dept', typeKey: 'careers.job4Type' },
  ];

  const sidebarItems = [
    { id: 'why-oxbridge', label: t('careers.whyTitle') },
    { id: 'benefits', label: t('careers.benefitsTitle') },
    { id: 'openings', label: t('careers.openingsTitle') },
    { id: 'apply', label: t('careers.howToApplyTitle') },
  ];

  return (
    <ContentPageLayout
      title={t('careers.pageTitle')}
      subtitle={t('careers.pageSubtitle')}
      breadcrumb={[{ label: t('careers.pageTitle'), href: '/careers' }]}
      backgroundVariant="warm"
      sidebarItems={sidebarItems}
    >
      <ContentSection id="why-oxbridge" title={t('careers.whyTitle')}>
        <p>{t('careers.whyDescription')}</p>
      </ContentSection>

      <CalloutBox variant="highlight" title={t('careers.missionTitle')}>
        {t('careers.missionDescription')}
      </CalloutBox>

      {/* Benefits */}
      <section id="benefits" className="scroll-mt-24">
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
            {t('careers.benefitsTitle')}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="p-6 rounded-xl bg-card border border-border">
                <b.icon className="w-8 h-8 text-accent mb-3" />
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {t(b.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground">{t(b.descKey)}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Current Openings */}
      <section id="openings" className="scroll-mt-24">
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
            {t('careers.openingsTitle')}
          </h2>
          <div className="space-y-4">
            {openings.map((job, i) => (
              <div key={i} className="p-5 rounded-xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-medium text-foreground">{t(job.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t(job.deptKey)} • {t(job.typeKey)}
                  </p>
                </div>
                <span className="text-sm font-medium text-primary cursor-pointer hover:underline">
                  {t('careers.viewDetails')}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* How to Apply */}
      <ContentSection id="apply" title={t('careers.howToApplyTitle')}>
        <p>{t('careers.howToApplyDescription')}</p>
      </ContentSection>

      <SectionCTA
        title={t('careers.ctaTitle')}
        description={t('careers.ctaDescription')}
        primaryAction={{ label: t('careers.sendCV'), href: 'mailto:careers@oxbridge.uz', icon: Mail }}
        variant="accent"
      />
    </ContentPageLayout>
  );
};

export default Careers;
