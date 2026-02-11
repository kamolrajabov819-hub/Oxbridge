import { ReactNode } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';

interface ContentSectionProps {
  id?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

export const ContentSection = ({ id, title, children, className = '' }: ContentSectionProps) => {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <FadeIn>
        {title && (
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6">
            {title}
          </h2>
        )}
        <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
          {children}
        </div>
      </FadeIn>
    </section>
  );
};
