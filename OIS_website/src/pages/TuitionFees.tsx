import { useTranslation } from 'react-i18next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/layout/Footer';
import { InteriorHero } from '@/components/content/InteriorHero';
import { FadeIn } from '@/components/animations/FadeIn';
import { Check, Download, CreditCard, Users, Percent, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const TuitionFees = () => {
  const { t } = useTranslation();

  const programs = [
    {
      titleKey: 'tuition.earlyYearsTitle',
      ageKey: 'tuition.earlyYearsAge',
      price: '$10,000 - $12,000',
      color: 'bg-stage-early/10 border-stage-early/20',
      accent: 'text-stage-early',
    },
    {
      titleKey: 'tuition.primaryTitle',
      ageKey: 'tuition.primaryAge',
      price: '$12,000 - $15,000',
      color: 'bg-stage-primary/10 border-stage-primary/20',
      accent: 'text-stage-primary',
    },
    {
      titleKey: 'tuition.highSchoolTitle',
      ageKey: 'tuition.highSchoolAge',
      price: '$16,000 - $20,000',
      color: 'bg-stage-high/10 border-stage-high/20',
      accent: 'text-stage-high',
    },
  ];

  const includedItems = [
    'tuition.includedItems.materials',
    'tuition.includedItems.lunch',
    'tuition.includedItems.activities',
    'tuition.includedItems.support',
    'tuition.includedItems.assessment',
    'tuition.includedItems.insurance',
  ];

  const additionalFees = [
    { nameKey: 'tuition.registrationFee', descKey: 'tuition.registrationFeeDesc', price: '$500' },
    { nameKey: 'tuition.uniformFee', descKey: 'tuition.uniformFeeDesc', price: '$200 - $350' },
    { nameKey: 'tuition.transportFee', descKey: 'tuition.transportFeeDesc', price: '$1,200 - $2,400' },
  ];

  const paymentPlans = [
    { nameKey: 'tuition.annualPayment', descKey: 'tuition.annualPaymentDesc', icon: CreditCard },
    { nameKey: 'tuition.semesterPayment', descKey: 'tuition.semesterPaymentDesc', icon: CreditCard },
    { nameKey: 'tuition.monthlyPayment', descKey: 'tuition.monthlyPaymentDesc', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <InteriorHero
        title={t('tuition.pageTitle')}
        subtitle={t('tuition.pageSubtitle')}
        breadcrumb={[
          { label: t('nav.admissions'), href: '#' },
          { label: t('nav.tuitionFees'), href: '/tuition-fees' },
        ]}
        backgroundVariant="primary"
      />

      <div className="container max-w-6xl mx-auto px-4 py-12 md:py-16">
        {/* Overview Section */}
        <FadeIn>
          <section className="mb-16">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              {t('tuition.overviewTitle')}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
              {t('tuition.overviewDescription')}
            </p>
          </section>
        </FadeIn>

        {/* Tuition by Program */}
        <FadeIn delay={0.1}>
          <section className="mb-16">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
              {t('tuition.programsTitle')}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {programs.map((program, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl border ${program.color} transition-transform hover:scale-[1.02]`}
                >
                  <h3 className={`font-serif text-xl font-semibold mb-1 ${program.accent}`}>
                    {t(program.titleKey)}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{t(program.ageKey)}</p>
                  <p className="text-2xl font-bold text-foreground">{program.price}</p>
                  <p className="text-muted-foreground text-sm">{t('common.perYear')}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* What's Included */}
        <FadeIn delay={0.2}>
          <section className="mb-16 bg-muted/50 rounded-2xl p-8">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6">
              {t('tuition.whatsIncluded')}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {includedItems.map((itemKey, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{t(itemKey)}</span>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* Additional Fees */}
        <FadeIn delay={0.3}>
          <section className="mb-16">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              {t('tuition.additionalFees')}
            </h2>
            <p className="text-muted-foreground mb-6">{t('tuition.additionalFeesDescription')}</p>
            <div className="space-y-4">
              {additionalFees.map((fee, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-background border border-border rounded-xl"
                >
                  <div>
                    <p className="font-medium text-foreground">{t(fee.nameKey)}</p>
                    <p className="text-sm text-muted-foreground">{t(fee.descKey)}</p>
                  </div>
                  <p className="font-semibold text-foreground">{fee.price}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* Payment Plans */}
        <FadeIn delay={0.4}>
          <section className="mb-16">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              {t('tuition.paymentPlans')}
            </h2>
            <p className="text-muted-foreground mb-6">{t('tuition.paymentPlansDescription')}</p>
            <div className="grid md:grid-cols-3 gap-6">
              {paymentPlans.map((plan, index) => (
                <div key={index} className="p-6 bg-background border border-border rounded-xl">
                  <plan.icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">{t(plan.nameKey)}</h3>
                  <p className="text-sm text-muted-foreground">{t(plan.descKey)}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* Sibling Discount */}
        <FadeIn delay={0.5}>
          <section className="mb-16 bg-primary/5 border border-primary/20 rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <Users className="w-10 h-10 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {t('tuition.siblingDiscount')}
                </h3>
                <p className="text-muted-foreground">{t('tuition.siblingDiscountDesc')}</p>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* Financial Aid */}
        <FadeIn delay={0.6}>
          <section className="mb-16">
            <div className="flex items-start gap-4">
              <Percent className="w-10 h-10 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {t('tuition.financialAid')}
                </h3>
                <p className="text-muted-foreground">{t('tuition.financialAidDescription')}</p>
              </div>
            </div>
          </section>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={0.7}>
          <section className="text-center py-12 bg-muted/30 rounded-2xl">
            <HelpCircle className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="font-serif text-2xl text-foreground mb-4">
              {t('tuition.requestInfo')}
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/book-tour"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                {t('common.bookTour')}
              </Link>
              <button className="px-6 py-3 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                {t('tuition.downloadBrochure')}
              </button>
            </div>
          </section>
        </FadeIn>
      </div>

      <Footer />
    </div>
  );
};

export default TuitionFees;
