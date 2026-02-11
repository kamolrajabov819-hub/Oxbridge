import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TuitionPreviewProps {
  variant: 'early' | 'primary' | 'high';
  programName: string;
  tuitionRange: {
    min: number;
    max: number;
    currency: string;
    period: string;
  };
  includes: string[];
}

export const TuitionPreview = ({
  variant,
  programName,
  tuitionRange,
  includes,
}: TuitionPreviewProps) => {
  const variantStyles = {
    early: {
      accent: 'text-journey-early',
      bg: 'bg-journey-early',
      bgLight: 'bg-journey-early-light',
      border: 'border-journey-early/30',
    },
    primary: {
      accent: 'text-journey-primary',
      bg: 'bg-journey-primary',
      bgLight: 'bg-journey-primary-light',
      border: 'border-journey-primary/30',
    },
    high: {
      accent: 'text-journey-high',
      bg: 'bg-journey-high',
      bgLight: 'bg-journey-high-light',
      border: 'border-journey-high/30',
    },
  };

  const styles = variantStyles[variant];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: tuitionRange.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-4xl mx-auto px-4">
        <FadeIn>
          <div className={`${styles.bgLight} ${styles.border} border rounded-2xl p-8 md:p-12`}>
            <div className="text-center mb-8">
              <span className={`text-sm font-medium ${styles.accent} uppercase tracking-wider`}>
                Investment
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-2 mb-2">
                {programName} Tuition
              </h2>
              <p className="text-muted-foreground">
                An investment in your child's future
              </p>
            </div>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-background rounded-xl p-6 md:p-8 shadow-soft text-center mb-8"
            >
              <p className="text-sm text-muted-foreground mb-2">Annual tuition range</p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="font-serif text-3xl md:text-4xl text-foreground">
                  {formatCurrency(tuitionRange.min)}
                </span>
                <span className="text-muted-foreground">–</span>
                <span className="font-serif text-3xl md:text-4xl text-foreground">
                  {formatCurrency(tuitionRange.max)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">{tuitionRange.period}</p>
            </motion.div>

            {/* What's Included */}
            <div className="mb-8">
              <h3 className="font-medium text-foreground text-center mb-4">Tuition includes:</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {includes.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full ${styles.bg} flex items-center justify-center flex-shrink-0`}>
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Link
                to="/tuition"
                className={`inline-flex items-center gap-2 px-6 py-3 ${styles.bg} text-white rounded-lg font-medium hover:opacity-90 transition-opacity group`}
              >
                See Full Pricing Details
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-sm text-muted-foreground mt-4">
                Flexible payment plans and sibling discounts available
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
