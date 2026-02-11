import { ContentPageLayout } from '@/components/content/ContentPageLayout';
import { ContentSection } from '@/components/content/ContentSection';
import { ImageBlock } from '@/components/content/ImageBlock';
import { CalloutBox } from '@/components/content/CalloutBox';
import { SectionCTA } from '@/components/content/SectionCTA';
import { GlossaryTerm } from '@/components/content/GlossaryTerm';
import { glossary } from '@/data/glossary';
import { Calendar, Users } from 'lucide-react';

const sidebarItems = [
  { id: 'philosophy', label: 'Our Philosophy' },
  { id: 'student-centered', label: 'Student-Centered Learning' },
  { id: 'inquiry-based', label: 'Inquiry-Based Approach' },
  { id: 'social-emotional', label: 'Social-Emotional Growth' },
  { id: 'pathways', label: 'Academic Pathways' },
];

const OurApproach = () => {
  return (
    <ContentPageLayout
      title="Our Approach"
      subtitle="Education that honors each child's unique journey while building the skills they need to thrive."
      breadcrumb={[{ label: 'Our Approach', href: '/our-approach' }]}
      backgroundVariant="primary"
      sidebarItems={sidebarItems}
    >
      {/* Philosophy Section */}
      <ContentSection id="philosophy" title="Our Educational Philosophy">
        <p>
          At Oxbridge International School, we believe that every child is born with 
          an innate curiosity and capacity for learning. Our role as educators is not 
          to fill vessels, but to kindle flames — nurturing each student's natural 
          desire to explore, question, and understand the world around them.
        </p>
        <p>
          Our approach combines the rigor of internationally recognized curricula 
          with the warmth and care of a close-knit community. We create environments 
          where children feel safe to take risks, make mistakes, and grow from them.
        </p>
      </ContentSection>

      <ImageBlock
        src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200"
        alt="Students engaged in collaborative learning"
        caption="Our learning spaces are designed to encourage collaboration and creativity."
      />

      {/* Student-Centered Learning */}
      <ContentSection id="student-centered" title="Student-Centered Learning">
        <p>
          Traditional education often asks: "What should students learn?" We ask a 
          different question: "Who is this student becoming?" This shift in perspective 
          transforms everything — from how we design lessons to how we measure success.
        </p>

        <CalloutBox variant="highlight" title="The Compete-With-Yourself Approach">
          We measure growth against each student's personal baseline, not arbitrary 
          external standards. This approach builds intrinsic motivation and resilience 
          rather than anxiety about comparison with peers.
        </CalloutBox>

        <p>
          Our teachers are trained to recognize and respond to individual learning 
          styles, paces, and interests. Small class sizes ensure that no child gets 
          lost in the crowd — every student is seen, known, and valued.
        </p>
      </ContentSection>

      {/* Mid-page CTA */}
      <SectionCTA
        title="See Our Approach in Action"
        description="Visit our campus and observe how student-centered learning works in practice."
        primaryAction={{
          label: 'Book a Tour',
          href: '/book-tour',
          icon: Calendar,
        }}
        secondaryAction={{
          label: 'Meet Our Teachers',
          href: '/faculty',
        }}
        variant="accent"
      />

      {/* Inquiry-Based Approach */}
      <ContentSection id="inquiry-based" title="Inquiry-Based Learning">
        <p>
          Questions drive our classrooms. Rather than presenting information to be 
          memorized, we guide students through the process of discovering knowledge 
          for themselves. This <GlossaryTerm term="Inquiry-Based Learning" explanation={glossary['Inquiry-Based Learning']} /> approach develops critical thinking skills that last 
          a lifetime.
        </p>

        <ImageBlock
          src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800"
          alt="Student conducting a science experiment"
          layout="right"
          aspectRatio={4/3}
        />

        <p>
          In our Early Years program, inquiry looks like extended play-based 
          exploration. A child fascinated by insects might spend weeks observing, 
          drawing, and researching bugs — building literacy, science, and art skills 
          along the way. Our approach draws from <GlossaryTerm term="Reggio Emilia" explanation={glossary['Reggio Emilia']} /> and <GlossaryTerm term="Montessori" explanation={glossary.Montessori} /> principles.
        </p>
        <p>
          In our upper grades, inquiry becomes more structured but no less student-driven. 
          The <GlossaryTerm term="IB" explanation={glossary.IB}>IB framework</GlossaryTerm>, in particular, emphasizes <GlossaryTerm term="Student Agency" explanation={glossary['Student Agency']}>student agency</GlossaryTerm> in choosing 
          research questions and designing investigations.
        </p>
      </ContentSection>

      <CalloutBox variant="quote" attribution="Dr. Sarah Chen, Head of School">
        "When students own their questions, they own their learning. Our job is to 
        help them ask better questions and equip them with the tools to find answers."
      </CalloutBox>

      {/* Social-Emotional Growth */}
      <ContentSection id="social-emotional" title="Social-Emotional Development">
        <p>
          Academic excellence means little without emotional intelligence. We 
          integrate <GlossaryTerm term="Social-Emotional Learning" explanation={glossary['Social-Emotional Learning']}>social-emotional learning</GlossaryTerm> throughout the day — not as an 
          add-on program, but as the foundation upon which all other learning rests.
        </p>

        <CalloutBox variant="info" title="The Circle Time Difference">
          Every day begins with circle time, where students practice greeting each 
          other, sharing feelings, and setting intentions. These rituals build 
          community and help children develop emotional vocabulary.
        </CalloutBox>

        <p>
          Our counselors work alongside teachers to support students' emotional 
          wellbeing. Through <GlossaryTerm term="Formative Assessment" explanation={glossary['Formative Assessment']}>formative assessment</GlossaryTerm> and <GlossaryTerm term="Differentiated Learning" explanation={glossary['Differentiated Learning']}>differentiated learning</GlossaryTerm>, we ensure every child 
          gets the support they need — whether navigating friendship challenges, family 
          changes, or academic stress.
        </p>
      </ContentSection>

      {/* Academic Pathways */}
      <ContentSection id="pathways" title="Academic Pathways">
        <p>
          We offer two distinct pathways for upper school students, each leading 
          to excellent university opportunities:
        </p>

        <div className="grid md:grid-cols-2 gap-6 my-8 not-prose">
          <div className="p-6 rounded-xl bg-pathway-ib-light border border-pathway-ib/20">
            <h4 className="font-serif text-xl text-foreground mb-2"><GlossaryTerm term="IB" explanation={glossary.IB}>IB</GlossaryTerm> Diploma Programme</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The gold standard for international university preparation. The <GlossaryTerm term="DP" explanation={glossary.DP}>DP</GlossaryTerm> develops 
              critical thinking, research skills, and global perspective.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-pathway-russian-light border border-pathway-russian/20">
            <h4 className="font-serif text-xl text-foreground mb-2">Russian National Curriculum</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Rigorous academic foundation recognized by universities across 
              Russia and Central Asia. Strong emphasis on mathematics and sciences.
            </p>
          </div>
        </div>

        <p>
          Students can switch between pathways until Grade 9, allowing families 
          time to determine the best fit. Our advisors work closely with families 
          to ensure each student is on the path that aligns with their goals.
        </p>
      </ContentSection>

      {/* Final CTA */}
      <SectionCTA
        title="Ready to Learn More?"
        description="Schedule a personal consultation to discuss how Oxbridge can support your child's unique journey."
        primaryAction={{
          label: 'Schedule Consultation',
          href: '/book-tour',
          icon: Users,
        }}
        secondaryAction={{
          label: 'Download Curriculum Guide',
          href: '/resources/curriculum-guide.pdf',
        }}
        variant="default"
      />
    </ContentPageLayout>
  );
};

export default OurApproach;
