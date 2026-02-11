import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { CountUp } from '@/components/animations/CountUp';
import { FadeIn } from '@/components/animations/FadeIn';
import { GraduationCap, Users, Globe, Award } from 'lucide-react';

interface Stat {
  value: number;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
}

const stats: Stat[] = [
  {
    value: 16,
    label: 'Years of Excellence',
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    value: 98,
    suffix: '%',
    label: 'University Acceptance',
    icon: <Award className="w-6 h-6" />,
  },
  {
    value: 42,
    label: 'Nationalities',
    icon: <Globe className="w-6 h-6" />,
  },
  {
    value: 850,
    suffix: '+',
    label: 'Students',
    icon: <Users className="w-6 h-6" />,
  },
];

export const StatsSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-neutral-50">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary-600 mb-3">
            Trusted by Families Worldwide
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto">
            Our track record speaks to the transformative education we provide.
          </p>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <FadeIn
              key={stat.label}
              delay={index * 0.1}
              className="text-center"
            >
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="p-6 rounded-xl bg-neutral-white border border-neutral-200 shadow-soft hover:shadow-medium transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 mb-4">
                  {stat.icon}
                </div>
                <div className="font-serif text-3xl md:text-4xl font-semibold text-primary-600 mb-1">
                  <CountUp 
                    end={stat.value} 
                    suffix={stat.suffix || ''} 
                    duration={2000 + index * 200}
                  />
                </div>
                <p className="text-sm text-neutral-500 font-medium">{stat.label}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
