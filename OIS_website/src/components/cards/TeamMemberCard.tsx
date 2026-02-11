import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, GraduationCap, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TeamMemberCardProps {
  name: string;
  role: string;
  photo?: string;
  qualifications?: string[];
  specializations?: string[];
  bio?: string;
  variant?: 'compact' | 'featured';
  className?: string;
}

export const TeamMemberCard = ({
  name,
  role,
  photo,
  qualifications = [],
  specializations = [],
  bio,
  variant = 'compact',
  className,
}: TeamMemberCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasExpandableContent = bio || qualifications.length > 0 || specializations.length > 0;

  if (variant === 'featured') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={cn(
          "bg-card border border-border rounded-xl overflow-hidden shadow-soft",
          className
        )}
      >
        <div className="md:flex">
          {/* Photo */}
          <div className="md:w-1/3 aspect-[3/4] md:aspect-auto bg-muted">
            {photo ? (
              <img
                src={photo}
                alt={name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary">
                <span className="font-serif text-5xl text-primary/50">
                  {name.charAt(0)}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="md:w-2/3 p-6 md:p-8">
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-1">
              {name}
            </h3>
            <p className="text-primary font-medium mb-4">{role}</p>

            {bio && (
              <p className="text-muted-foreground leading-relaxed mb-6">
                {bio}
              </p>
            )}

            {qualifications.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>Qualifications</span>
                </div>
                <ul className="space-y-1">
                  {qualifications.map((qual, index) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      {qual}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {specializations.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                  <Award className="w-4 h-4" />
                  <span>Specializations</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {specializations.map((spec, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  // Compact variant
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "bg-card border border-border rounded-xl overflow-hidden shadow-soft hover:shadow-medium transition-shadow",
        className
      )}
    >
      {/* Photo */}
      <div className="aspect-[4/3] bg-muted relative overflow-hidden">
        {photo ? (
          <img
            src={photo}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary">
            <span className="font-serif text-4xl text-primary/50">
              {name.charAt(0)}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-serif text-lg font-semibold text-foreground mb-0.5">
          {name}
        </h3>
        <p className="text-sm text-primary font-medium mb-3">{role}</p>

        {specializations.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {specializations.slice(0, 3).map((spec, index) => (
              <span
                key={index}
                className="px-2 py-0.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
              >
                {spec}
              </span>
            ))}
            {specializations.length > 3 && (
              <span className="px-2 py-0.5 text-xs text-muted-foreground">
                +{specializations.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Expandable Section */}
        {hasExpandableContent && (
          <>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors w-full"
            >
              <span>{isExpanded ? 'Show less' : 'Learn more'}</span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform",
                  isExpanded && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 mt-3 border-t border-border space-y-3">
                    {bio && (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {bio}
                      </p>
                    )}

                    {qualifications.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-foreground mb-1">Qualifications</p>
                        <ul className="space-y-0.5">
                          {qualifications.map((qual, index) => (
                            <li key={index} className="text-xs text-muted-foreground">
                              • {qual}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </motion.div>
  );
};
