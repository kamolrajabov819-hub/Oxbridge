import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { Check } from 'lucide-react';

interface CurriculumPath {
  id: string;
  name: string;
  shortName: string;
  description: string;
  highlights: string[];
  outcomes: string[];
  color: 'russian' | 'ib' | 'unified';
}

interface CurriculumTabsProps {
  title: string;
  subtitle?: string;
  paths: CurriculumPath[];
  variant: 'early' | 'primary' | 'high';
}

export const CurriculumTabs = ({ title, subtitle, paths, variant }: CurriculumTabsProps) => {
  const [activeTab, setActiveTab] = useState(paths[0]?.id || '');

  const colorStyles = {
    russian: {
      bg: 'bg-pathway-russian-light',
      border: 'border-pathway-russian',
      text: 'text-pathway-russian',
      tabActive: 'bg-pathway-russian text-white',
    },
    ib: {
      bg: 'bg-pathway-ib-light',
      border: 'border-pathway-ib',
      text: 'text-pathway-ib',
      tabActive: 'bg-pathway-ib text-white',
    },
    unified: {
      bg: 'bg-journey-primary-light',
      border: 'border-journey-primary',
      text: 'text-journey-primary',
      tabActive: 'bg-journey-primary text-white',
    },
  };

  const activePath = paths.find((p) => p.id === activeTab);
  const activeStyles = activePath ? colorStyles[activePath.color] : colorStyles.unified;

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </FadeIn>

        {/* Tabs */}
        {paths.length > 1 && (
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-muted rounded-xl p-1.5">
              {paths.map((path) => {
                const isActive = activeTab === path.id;
                const pathStyles = colorStyles[path.color];
                return (
                  <button
                    key={path.id}
                    onClick={() => setActiveTab(path.id)}
                    className={`relative px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                      isActive
                        ? pathStyles.tabActive
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {path.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Content */}
        <AnimatePresence mode="wait">
          {activePath && (
            <motion.div
              key={activePath.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`${activeStyles.bg} rounded-2xl p-8 md:p-12 border-2 ${activeStyles.border}`}
            >
              <div className="grid lg:grid-cols-2 gap-10">
                {/* Left: Description & Highlights */}
                <div>
                  <h3 className="font-serif text-2xl text-foreground mb-4">
                    {activePath.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {activePath.description}
                  </p>

                  <h4 className="font-semibold text-foreground mb-4">
                    Program Highlights
                  </h4>
                  <ul className="space-y-3">
                    {activePath.highlights.map((highlight, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className={`w-5 h-5 rounded-full ${activeStyles.text} bg-background flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-foreground">{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Right: Outcomes */}
                <div className="bg-background/50 rounded-xl p-6">
                  <h4 className="font-semibold text-foreground mb-4">
                    Learning Outcomes
                  </h4>
                  <ul className="space-y-4">
                    {activePath.outcomes.map((outcome, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <span className={`font-serif text-2xl ${activeStyles.text} leading-none`}>
                          {index + 1}
                        </span>
                        <span className="text-muted-foreground leading-relaxed pt-1">
                          {outcome}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
