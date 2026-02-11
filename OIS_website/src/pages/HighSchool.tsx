import { Header } from '@/components/Header';
import { Footer } from '@/components/layout/Footer';
import { AgeGroupHero } from '@/components/agegroup/AgeGroupHero';
import { CurriculumTabs } from '@/components/agegroup/CurriculumTabs';
import { PhilosophySection } from '@/components/agegroup/PhilosophySection';
import { DayInLife } from '@/components/agegroup/DayInLife';
import { SupportSystem } from '@/components/agegroup/SupportSystem';
import { FeaturedEducators } from '@/components/agegroup/FeaturedEducators';
import { FacilitiesPreview } from '@/components/agegroup/FacilitiesPreview';
import { TuitionPreview } from '@/components/agegroup/TuitionPreview';
import { AgeGroupCTA } from '@/components/agegroup/AgeGroupCTA';
import { RelatedLinks } from '@/components/agegroup/RelatedLinks';
import { GraduationCap, Target, Briefcase, Brain, Heart, Lightbulb } from 'lucide-react';

const curriculumPaths = [
  {
    id: 'ib',
    name: 'IB Diploma Programme',
    shortName: 'IB Diploma',
    description: 'The gold standard in international education, the IB Diploma is recognized by universities worldwide. Students complete six subjects, write an extended essay, engage in CAS activities, and develop critical thinking through Theory of Knowledge.',
    highlights: [
      'Six subjects across humanities, sciences, and languages',
      'Extended Essay: 4,000-word independent research',
      'Theory of Knowledge course exploring nature of knowledge',
      'CAS: Creativity, Activity, Service requirements',
      'Internal and external assessment components',
      'Maximum 45 points recognized by top universities globally',
    ],
    outcomes: [
      'Gain admission to world-leading universities',
      'Develop advanced research and writing skills',
      'Build intellectual confidence and academic resilience',
      'Cultivate global perspective and ethical reasoning',
      'Graduate as a balanced, principled learner',
    ],
    color: 'ib' as const,
  },
  {
    id: 'russian',
    name: 'Russian Attestat Programme',
    shortName: 'Russian Attestat',
    description: 'Our Russian secondary programme culminates in the Attestat, preparing students for university entrance examinations across Russia and CIS countries. The curriculum emphasizes deep subject mastery and rigorous academic preparation.',
    highlights: [
      'Comprehensive coverage of all core subjects',
      'Advanced mathematics and science specializations',
      'Preparation for EGE (Unified State Exam)',
      'Strong literature and humanities foundation',
      'Optional Olympiad preparation tracks',
      'Dual diploma option with IB subjects',
    ],
    outcomes: [
      'Qualify for top Russian and CIS universities',
      'Achieve deep mastery in chosen specialization',
      'Develop strong analytical and problem-solving abilities',
      'Build discipline and academic excellence habits',
      'Option to pursue dual diploma for global opportunities',
    ],
    color: 'russian' as const,
  },
];

const philosophyData = {
  competeMeaning: 'For our high school students, "competing with yourself" means owning your future. Students set ambitious personal goals, track their progress, and learn to push beyond their comfort zone while maintaining balance. Our advisors help them develop a Plan A, B, and C for life after graduation.',
  developmentalFocus: [
    {
      title: 'Becoming Myself',
      description: 'High school is when students discover who they truly are. We support their identity formation while challenging them to grow.',
    },
    {
      title: 'Academic Mastery',
      description: 'Rigorous coursework prepares students for university success, developing expertise and intellectual confidence.',
    },
    {
      title: 'Leadership & Service',
      description: 'Students learn to lead, serve, and make meaningful contributions to their communities and the world.',
    },
  ],
  quote: {
    text: 'Our role isn\'t to tell students who to become — it\'s to help them discover it for themselves and give them the tools to get there.',
    attribution: 'Dr. Alexandra Fedorova, Head of High School',
  },
};

const scheduleData = [
  { time: '7:45 AM', activity: 'Advisory', description: 'Check-in with advisor, announcements, and goal-setting for the day.', icon: 'sunrise' as const },
  { time: '8:00 AM', activity: 'Academic Blocks', description: 'Rotating 80-minute classes in core and elective subjects.', icon: 'book' as const },
  { time: '10:20 AM', activity: 'Break', description: 'Social time with peers, snacks, and informal mentoring.', icon: 'coffee' as const },
  { time: '10:40 AM', activity: 'Academic Blocks', description: 'Continuation of rigorous coursework with seminar-style discussions.', icon: 'users' as const },
  { time: '12:50 PM', activity: 'Lunch', description: 'Community lunch with clubs, office hours, and social time.', icon: 'apple' as const },
  { time: '1:30 PM', activity: 'Afternoon Sessions', description: 'Labs, arts, sports, or independent study periods.', icon: 'palette' as const },
  { time: '3:30 PM', activity: 'Co-Curriculars', description: 'Athletics, clubs, service projects, or exam preparation.', icon: 'moon' as const },
];

const scheduleImages = [
  { src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800', alt: 'High school students in collaborative discussion' },
  { src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600', alt: 'Student focused on independent study' },
  { src: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600', alt: 'Science laboratory session' },
];

const supportItems = [
  { icon: GraduationCap, title: 'University Counseling', description: 'Dedicated counselors guide students through university selection, applications, and scholarship opportunities worldwide.' },
  { icon: Target, title: 'Plan A, B, & C', description: 'Every student develops multiple pathways ensuring they have excellent options regardless of exam outcomes.' },
  { icon: Briefcase, title: 'Career Exploration', description: 'Internships, job shadows, and career mentorship help students connect academics to future professional paths.' },
  { icon: Brain, title: 'Academic Coaching', description: 'Individual coaching helps students develop time management, study strategies, and self-advocacy skills.' },
  { icon: Heart, title: 'Wellbeing Support', description: 'School counselors and peer support programs address the social-emotional needs of adolescents.' },
  { icon: Lightbulb, title: 'Leadership Development', description: 'Student council, house leadership, and service projects develop the leaders of tomorrow.' },
];

const educators = [
  { id: '1', name: 'Dr. Alexandra Fedorova', role: 'Head of High School', credentials: 'Oxford University', bio: 'Alexandra brings her experience from leading international schools to ensure our students are prepared for the world\'s best universities.', image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600' },
  { id: '2', name: 'Mr. David Thompson', role: 'IB Diploma Coordinator', credentials: 'IB Examiner', bio: 'David\'s deep expertise in the IB Diploma helps students achieve their highest potential and gain admission to their dream universities.', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600' },
  { id: '3', name: 'Ms. Natalia Smirnova', role: 'University Counselor', credentials: 'Former Admissions Officer', bio: 'With insider knowledge from university admissions, Natalia guides students through the complex application process with confidence.', image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600' },
];

const facilitiesData = [
  { name: 'Science Laboratories', description: 'University-grade labs for physics, chemistry, and biology with research capabilities.', image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600' },
  { name: 'Innovation Hub', description: 'Technology center with 3D printers, robotics equipment, and coding workstations.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600' },
  { name: 'Performance Arts Center', description: '300-seat theater, music studios, and art galleries for creative expression.', image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600' },
];

const tuitionData = {
  programName: 'High School',
  tuitionRange: { min: 16000, max: 20000, currency: 'USD', period: 'per academic year' },
  includes: ['All curriculum materials and textbooks', 'IB examination fees (IB track)', 'University counseling services', 'Athletic programs and equipment', 'Co-curricular activities', 'Standardized test preparation'],
};

const relatedLinksData = {
  otherAgeGroups: [
    { name: 'Early Years', ageRange: '2-6', href: '/early-years', variant: 'early' as const },
    { name: 'Primary Years', ageRange: '6-12', href: '/primary', variant: 'primary' as const },
  ],
  admissionsLinks: [
    { title: 'Book a Tour', description: 'Experience our high school.', href: '/book-tour', icon: 'calendar' as const },
    { title: 'Apply Now', description: 'Join our community.', href: '/apply', icon: 'file' as const },
    { title: 'University Results', description: 'Where our graduates go.', href: '/university-results', icon: 'graduation' as const },
    { title: 'Meet Our Team', description: 'Expert educators.', href: '/faculty', icon: 'users' as const },
  ],
};

const HighSchool = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <AgeGroupHero
        ageRange="13–18"
        title="High School"
        subtitle="Becoming Myself"
        description="Where potential transforms into achievement. Rigorous academics, expert guidance, and meaningful experiences prepare students for university and beyond."
        image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600"
        variant="high"
        breadcrumb={[
          { label: 'Programs', href: '#' },
          { label: 'High School', href: '/high-school' },
        ]}
      />

      <CurriculumTabs
        title="Pathways to Excellence"
        subtitle="Two rigorous academic pathways — both leading to outstanding university opportunities and lifelong success."
        paths={curriculumPaths}
        variant="high"
      />

      <PhilosophySection
        variant="high"
        competeMeaning={philosophyData.competeMeaning}
        developmentalFocus={philosophyData.developmentalFocus}
        quote={philosophyData.quote}
      />

      <DayInLife
        variant="high"
        schedule={scheduleData}
        images={scheduleImages}
      />

      <SupportSystem
        title="Preparing for What's Next"
        subtitle="Comprehensive support ensures every student graduates ready for university, career, and life."
        items={supportItems}
        variant="high"
      />

      <FeaturedEducators
        title="Meet Our High School Faculty"
        subtitle="Expert educators and counselors who guide students toward their ambitious goals."
        educators={educators}
        variant="high"
      />

      <FacilitiesPreview
        variant="high"
        facilities={facilitiesData}
        campusLink="/campus/main"
        campusName="Main Campus"
      />

      <TuitionPreview
        variant="high"
        programName={tuitionData.programName}
        tuitionRange={tuitionData.tuitionRange}
        includes={tuitionData.includes}
      />

      <AgeGroupCTA ageGroup="High School" variant="high" />

      <RelatedLinks
        currentVariant="high"
        otherAgeGroups={relatedLinksData.otherAgeGroups}
        admissionsLinks={relatedLinksData.admissionsLinks}
      />

      <Footer />
    </div>
  );
};

export default HighSchool;
