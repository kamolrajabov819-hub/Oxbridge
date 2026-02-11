import { useTranslation } from 'react-i18next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/layout/Footer';
import { InteriorHero } from '@/components/content/InteriorHero';
import { FadeIn } from '@/components/animations/FadeIn';
import { 
  FileText, MapPin, ClipboardList, Users, CheckCircle, GraduationCap,
  Calendar, Clock, ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const HowToApply = () => {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const steps = [
    { icon: FileText, titleKey: 'apply.step1Title', descKey: 'apply.step1Desc', number: 1 },
    { icon: MapPin, titleKey: 'apply.step2Title', descKey: 'apply.step2Desc', number: 2 },
    { icon: ClipboardList, titleKey: 'apply.step3Title', descKey: 'apply.step3Desc', number: 3 },
    { icon: Users, titleKey: 'apply.step4Title', descKey: 'apply.step4Desc', number: 4 },
    { icon: CheckCircle, titleKey: 'apply.step5Title', descKey: 'apply.step5Desc', number: 5 },
    { icon: GraduationCap, titleKey: 'apply.step6Title', descKey: 'apply.step6Desc', number: 6 },
  ];

  const documents = [
    'apply.doc1',
    'apply.doc2',
    'apply.doc3',
    'apply.doc4',
    'apply.doc5',
    'apply.doc6',
  ];

  const timeline = [
    {
      periodKey: 'apply.earlyAdmission',
      dateKey: 'apply.earlyAdmissionDate',
      descKey: 'apply.earlyAdmissionDesc',
      highlight: true,
    },
    {
      periodKey: 'apply.regularAdmission',
      dateKey: 'apply.regularAdmissionDate',
      descKey: 'apply.regularAdmissionDesc',
      highlight: false,
    },
    {
      periodKey: 'apply.lateAdmission',
      dateKey: 'apply.lateAdmissionDate',
      descKey: 'apply.lateAdmissionDesc',
      highlight: false,
    },
  ];

  const faqs = [
    { questionKey: 'apply.faq1Question', answerKey: 'apply.faq1Answer' },
    { questionKey: 'apply.faq2Question', answerKey: 'apply.faq2Answer' },
    { questionKey: 'apply.faq3Question', answerKey: 'apply.faq3Answer' },
    { questionKey: 'apply.faq4Question', answerKey: 'apply.faq4Answer' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <InteriorHero
        title={t('apply.pageTitle')}
        subtitle={t('apply.pageSubtitle')}
        breadcrumb={[
          { label: t('nav.admissions'), href: '#' },
          { label: t('nav.howToApply'), href: '/how-to-apply' },
        ]}
        backgroundVariant="primary"
      />

      <div className="container max-w-6xl mx-auto px-4 py-12 md:py-16">
        {/* Application Process */}
        <FadeIn>
          <section className="mb-16">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              {t('apply.processTitle')}
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-3xl">
              {t('apply.processDescription')}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="relative p-6 bg-background border border-border rounded-2xl hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold">{step.number}</span>
                    </div>
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{t(step.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground">{t(step.descKey)}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* Required Documents */}
        <FadeIn delay={0.1}>
          <section className="mb-16 bg-muted/50 rounded-2xl p-8">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              {t('apply.documentsTitle')}
            </h2>
            <p className="text-muted-foreground mb-6">{t('apply.documentsDescription')}</p>
            <div className="grid md:grid-cols-2 gap-4">
              {documents.map((docKey, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{t(docKey)}</span>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* Application Timeline */}
        <FadeIn delay={0.2}>
          <section className="mb-16">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              {t('apply.timelineTitle')}
            </h2>
            <p className="text-muted-foreground mb-8">{t('apply.timelineDescription')}</p>

            <div className="grid md:grid-cols-3 gap-6">
              {timeline.map((period, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl border ${
                    period.highlight
                      ? 'bg-primary/5 border-primary/30'
                      : 'bg-background border-border'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className={`w-5 h-5 ${period.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className="text-sm font-medium text-muted-foreground">{t(period.dateKey)}</span>
                  </div>
                  <h3 className={`font-semibold mb-2 ${period.highlight ? 'text-primary' : 'text-foreground'}`}>
                    {t(period.periodKey)}
                  </h3>
                  <p className="text-sm text-muted-foreground">{t(period.descKey)}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* FAQ Section */}
        <FadeIn delay={0.3}>
          <section className="mb-16">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
              {t('apply.faqTitle')}
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-border rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-medium text-foreground">{t(faq.questionKey)}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground transition-transform ${
                        openFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-4 pb-4">
                      <p className="text-muted-foreground">{t(faq.answerKey)}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        {/* CTA Section */}
        <FadeIn delay={0.4}>
          <section className="text-center py-12 bg-primary/5 rounded-2xl">
            <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="font-serif text-2xl text-foreground mb-4">
              {t('apply.startApplication')}
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/apply"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                {t('common.applyNow')}
              </Link>
              <Link
                to="/book-tour"
                className="px-6 py-3 border border-border text-foreground rounded-lg font-medium hover:bg-muted transition-colors"
              >
                {t('apply.scheduleVisit')}
              </Link>
            </div>
            <p className="text-muted-foreground mt-4 text-sm">
              <Link to="/contact" className="text-primary hover:underline">
                {t('apply.contactAdmissions')}
              </Link>
            </p>
          </section>
        </FadeIn>
      </div>

      <Footer />
    </div>
  );
};

export default HowToApply;
