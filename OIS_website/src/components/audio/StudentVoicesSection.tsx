import { StudentVoice } from './StudentVoice';
import { studentVoices } from '@/data/studentVoices';
import { FadeIn } from '@/components/animations/FadeIn';

export const StudentVoicesSection = () => {
  // Select a curated mix of voices for the section
  const featuredVoices = [
    studentVoices.find(v => v.id === 'voice-6'), // Dmitri, Grade 10
    studentVoices.find(v => v.id === 'voice-3'), // Sofia, Grade 4
    studentVoices.find(v => v.id === 'voice-9'), // Anastasia, Grade 9
  ].filter(Boolean);

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-light text-foreground mb-4">
            Hear From Our Students
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            In their own words — what it's like to grow and learn at Oxbridge
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredVoices.map((voice, index) => (
            <FadeIn key={voice!.id} delay={index * 0.1}>
              <StudentVoice
                name={voice!.name}
                grade={voice!.grade}
                question={voice!.question}
                audioSrc={voice!.audioSrc}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
