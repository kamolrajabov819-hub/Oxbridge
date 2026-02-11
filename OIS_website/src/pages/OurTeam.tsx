import { ContentPageLayout } from '@/components/content/ContentPageLayout';
import { ContentSection } from '@/components/content/ContentSection';
import { TeamMemberCard } from '@/components/cards/TeamMemberCard';
import { SectionCTA } from '@/components/content/SectionCTA';
import { CalloutBox } from '@/components/content/CalloutBox';
import { leadership, earlyYearsTeam, primaryTeam, highSchoolTeam, supportTeam } from '@/data/teamData';
import { Users, Calendar } from 'lucide-react';

const sidebarItems = [
  { id: 'leadership', label: 'Leadership' },
  { id: 'early-years', label: 'Early Years' },
  { id: 'primary', label: 'Primary' },
  { id: 'high-school', label: 'High School' },
  { id: 'support', label: 'Support & Wellbeing' },
];

const OurTeam = () => {
  return (
    <ContentPageLayout
      title="Our Team"
      subtitle="Passionate educators from around the world, united by a commitment to every child's growth."
      breadcrumb={[
        { label: 'Our Team', href: '/our-team' },
      ]}
      backgroundVariant="warm"
      sidebarItems={sidebarItems}
    >
      {/* Leadership */}
      <ContentSection id="leadership" title="School Leadership">
        <p>
          Our leadership team brings decades of international education experience,
          guiding Oxbridge's vision of nurturing the whole child — academically,
          socially, and emotionally.
        </p>
      </ContentSection>

      <div className="space-y-8 not-prose">
        {leadership.map((member) => (
          <TeamMemberCard
            key={member.name}
            {...member}
            variant="featured"
          />
        ))}
      </div>

      <CalloutBox variant="quote" attribution="Dr. Sarah Chen, Head of School">
        "The best schools are built by the best people. We recruit educators
        who see teaching not just as a profession, but as a calling."
      </CalloutBox>

      {/* Early Years */}
      <ContentSection id="early-years" title="Early Years Team">
        <p>
          Our Early Years educators create safe, stimulating environments where
          young children learn through play, exploration, and guided discovery.
        </p>
      </ContentSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 not-prose">
        {earlyYearsTeam.map((member) => (
          <TeamMemberCard key={member.name} {...member} variant="compact" />
        ))}
      </div>

      {/* Primary */}
      <ContentSection id="primary" title="Primary School Team">
        <p>
          Our Primary teachers foster curiosity, independence, and a love for
          learning through inquiry-based approaches and differentiated instruction.
        </p>
      </ContentSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 not-prose">
        {primaryTeam.map((member) => (
          <TeamMemberCard key={member.name} {...member} variant="compact" />
        ))}
      </div>

      {/* Mid-page CTA */}
      <SectionCTA
        title="See Our Team in Action"
        description="Visit campus to observe how our educators create engaging learning experiences."
        primaryAction={{
          label: 'Book a Tour',
          href: '/book-tour',
          icon: Calendar,
        }}
        secondaryAction={{
          label: 'View Careers',
          href: '/careers',
        }}
        variant="accent"
      />

      {/* High School */}
      <ContentSection id="high-school" title="High School Team">
        <p>
          Our High School faculty are subject specialists and IB examiners who
          prepare students for top universities while mentoring them through
          the challenges of adolescence.
        </p>
      </ContentSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 not-prose">
        {highSchoolTeam.map((member) => (
          <TeamMemberCard key={member.name} {...member} variant="compact" />
        ))}
      </div>

      {/* Support & Wellbeing */}
      <ContentSection id="support" title="Support & Wellbeing">
        <p>
          Behind every thriving student is a network of support. Our counselors
          and specialists ensure every child has the emotional and academic
          scaffolding they need.
        </p>
      </ContentSection>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 not-prose">
        {supportTeam.map((member) => (
          <TeamMemberCard key={member.name} {...member} variant="compact" />
        ))}
      </div>

      {/* Final CTA */}
      <SectionCTA
        title="Join Our Team"
        description="We're always looking for passionate educators who share our vision. Explore current openings."
        primaryAction={{
          label: 'View Openings',
          href: '/careers',
          icon: Users,
        }}
        secondaryAction={{
          label: 'Contact Us',
          href: '/contact',
        }}
        variant="default"
      />
    </ContentPageLayout>
  );
};

export default OurTeam;
