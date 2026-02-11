import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { ArrowRight, Users, GraduationCap, FileText, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';

interface RelatedLink {
  title: string;
  description: string;
  href: string;
  icon: 'users' | 'graduation' | 'file' | 'calendar';
}

interface OtherAgeGroup {
  name: string;
  ageRange: string;
  href: string;
  variant: 'early' | 'primary' | 'high';
}

interface RelatedLinksProps {
  currentVariant: 'early' | 'primary' | 'high';
  otherAgeGroups: OtherAgeGroup[];
  admissionsLinks: RelatedLink[];
}

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  graduation: GraduationCap,
  file: FileText,
  calendar: Calendar,
};

export const RelatedLinks = ({
  currentVariant,
  otherAgeGroups,
  admissionsLinks,
}: RelatedLinksProps) => {
  const variantStyles = {
    early: {
      bg: 'bg-journey-early',
      bgLight: 'bg-journey-early-light',
      text: 'text-journey-early',
    },
    primary: {
      bg: 'bg-journey-primary',
      bgLight: 'bg-journey-primary-light',
      text: 'text-journey-primary',
    },
    high: {
      bg: 'bg-journey-high',
      bgLight: 'bg-journey-high-light',
      text: 'text-journey-high',
    },
  };

  const currentStyles = variantStyles[currentVariant];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Other Age Groups */}
        <FadeIn>
          <div className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground text-center mb-8">
              Explore Other Programs
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {otherAgeGroups.map((group, index) => {
                const groupStyles = variantStyles[group.variant];
                return (
                  <FadeIn key={group.href} delay={index * 0.1}>
                    <Link to={group.href}>
                      <motion.div
                        whileHover={{ y: -4, scale: 1.01 }}
                        className="bg-background rounded-xl p-6 shadow-soft border border-border flex items-center gap-4 group"
                      >
                        <div className={`w-16 h-16 rounded-full ${groupStyles.bgLight} flex items-center justify-center flex-shrink-0`}>
                          <span className={`font-serif text-lg ${groupStyles.text}`}>
                            {group.ageRange}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors">
                            {group.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">Ages {group.ageRange}</p>
                        </div>
                        <ArrowRight className={`w-5 h-5 ${groupStyles.text} group-hover:translate-x-1 transition-transform`} />
                      </motion.div>
                    </Link>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Admissions Next Steps */}
        <FadeIn delay={0.3}>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-foreground text-center mb-8">
              Next Steps
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {admissionsLinks.map((link, index) => {
                const Icon = iconMap[link.icon];
                return (
                  <FadeIn key={link.href} delay={0.4 + index * 0.1}>
                    <Link to={link.href}>
                      <motion.div
                        whileHover={{ y: -4 }}
                        className="bg-background rounded-xl p-5 shadow-soft border border-border group h-full"
                      >
                        <div className={`w-10 h-10 rounded-lg ${currentStyles.bgLight} flex items-center justify-center mb-3`}>
                          <Icon className={`w-5 h-5 ${currentStyles.text}`} />
                        </div>
                        <h3 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                          {link.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{link.description}</p>
                      </motion.div>
                    </Link>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
