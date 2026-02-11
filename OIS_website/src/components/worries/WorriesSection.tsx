import { parentWorries } from '@/data/parentWorries';
import { WorryCard } from './WorryCard';
import { FadeIn } from '@/components/animations/FadeIn';

export const WorriesSection = () => {
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <FadeIn className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            We Understand
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            The Questions That Keep You Up at Night
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Every parent worries. We've heard these concerns hundreds of times — 
            and we've built our school to address them.
          </p>
        </FadeIn>

        {/* Worry Cards */}
        <div className="space-y-4">
          {parentWorries.map((worry, index) => (
            <WorryCard key={worry.id} worry={worry} index={index} />
          ))}
        </div>

        {/* Closing Reassurance */}
        <FadeIn delay={0.4} className="mt-12 md:mt-16 text-center">
          <p className="text-muted-foreground italic">
            Still have questions? We'd love to hear what's on your mind.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center mt-4 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Let's Talk
          </a>
        </FadeIn>
      </div>
    </section>
  );
};
