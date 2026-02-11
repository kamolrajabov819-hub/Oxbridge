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
import { Heart, Shield, Sparkles, Users, Apple, Moon } from 'lucide-react';

const curriculumPaths = [
  {
    id: 'unified',
    name: 'Play-Based Early Years Curriculum',
    shortName: 'Our Approach',
    description: 'Our integrated early years program draws from the best of international early childhood frameworks, including Reggio Emilia, Montessori, and the IB Primary Years Programme. Children learn through purposeful play, guided exploration, and joyful discovery.',
    highlights: [
      'Child-led learning with teacher facilitation',
      'Multi-sensory exploration and hands-on activities',
      'Trilingual exposure: English, Russian, and Uzbek',
      'Nature-based learning and outdoor classroom time',
      'Creative expression through art, music, and movement',
      'Social-emotional learning woven into daily routines',
    ],
    outcomes: [
      'Develop foundational literacy and numeracy through play',
      'Build social skills and emotional regulation',
      'Cultivate curiosity, creativity, and love of learning',
      'Establish independence and self-help skills',
      'Form secure attachments with caring educators',
    ],
    color: 'unified' as const,
  },
];

const philosophyData = {
  competeMeaning: 'For our youngest learners, "competing with yourself" means celebrating each small victory — the first time they write their name, share a toy, or try something new. We help children see that every day brings a chance to grow, with no comparison to others needed.',
  developmentalFocus: [
    {
      title: 'Safe to Explore',
      description: 'Children need to feel completely secure before they can learn. Our warm, nurturing environment gives them the confidence to take risks.',
    },
    {
      title: 'Learning Through Play',
      description: 'Play is the work of childhood. Through carefully designed play experiences, children develop cognitive, social, and motor skills.',
    },
    {
      title: 'Building Connections',
      description: 'Strong relationships with teachers and peers form the foundation for all future learning and social development.',
    },
  ],
  quote: {
    text: 'When a child feels loved and safe, their natural desire to explore and learn blossoms beautifully.',
    attribution: 'Elena Volkov, Early Years Director',
  },
};

const scheduleData = [
  { time: '8:00 AM', activity: 'Arrival & Free Play', description: 'Gentle transition with self-selected activities as children arrive.', icon: 'sunrise' as const },
  { time: '8:45 AM', activity: 'Circle Time', description: 'Songs, stories, and calendar activities to gather the community.', icon: 'users' as const },
  { time: '9:15 AM', activity: 'Learning Centers', description: 'Rotation through art, sensory, dramatic play, and building centers.', icon: 'palette' as const },
  { time: '10:30 AM', activity: 'Snack & Outdoor Play', description: 'Healthy snack followed by exploration in our nature playground.', icon: 'apple' as const },
  { time: '11:30 AM', activity: 'Small Group Learning', description: 'Focused activities in literacy, numeracy, or project work.', icon: 'book' as const },
  { time: '12:00 PM', activity: 'Lunch & Rest', description: 'Family-style lunch followed by rest time with soft music.', icon: 'coffee' as const },
  { time: '2:00 PM', activity: 'Afternoon Activities', description: 'Music, movement, or special projects before dismissal.', icon: 'moon' as const },
];

const scheduleImages = [
  { src: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800', alt: 'Children playing in a bright classroom' },
  { src: 'https://images.unsplash.com/photo-1566140967404-b8b3932483f5?w=600', alt: 'Child painting at an easel' },
  { src: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=600', alt: 'Children reading together' },
];

const supportItems = [
  { icon: Heart, title: 'Attachment-Based Care', description: 'Each child is assigned a key teacher who builds a deep relationship with your child and serves as their primary point of connection throughout the day.' },
  { icon: Shield, title: 'Safe Exploration', description: 'Our environments are designed to encourage independence while ensuring safety, allowing children to take age-appropriate risks and build confidence.' },
  { icon: Sparkles, title: 'Wonder-Led Learning', description: 'Teachers follow children\'s natural curiosity, extending their interests into rich learning experiences across all developmental domains.' },
  { icon: Users, title: 'Small Group Sizes', description: 'With ratios of 1:6 for toddlers and 1:8 for pre-K, every child receives individualized attention and care.' },
  { icon: Apple, title: 'Nutrition & Wellness', description: 'Freshly prepared meals, supervised rest times, and daily outdoor play support physical health and establish healthy habits.' },
  { icon: Moon, title: 'Gentle Transitions', description: 'We work closely with families during settling-in periods and provide daily communication about your child\'s experiences.' },
];

const educators = [
  { id: '1', name: 'Ms. Sofia Petrova', role: 'Head of Early Years', credentials: 'M.Ed Early Childhood', bio: 'With 15 years nurturing young learners, Sofia creates magical spaces where children feel safe to explore and discover.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600' },
  { id: '2', name: 'Mr. James Chen', role: 'Lead Toddler Teacher', credentials: 'Montessori Certified', bio: 'James brings patience and playfulness to our youngest learners, helping them build confidence through gentle encouragement.', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600' },
  { id: '3', name: 'Ms. Dilnoza Karimova', role: 'Pre-K Lead Teacher', credentials: 'IB PYP Trained', bio: 'Dilnoza\'s warm classroom is filled with wonder, where children develop school-readiness skills through joyful inquiry.', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600' },
];

const facilitiesData = [
  { name: 'Nature Playground', description: 'Outdoor space with gardens, climbing structures, and sensory areas designed for young explorers.', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600' },
  { name: 'Discovery Rooms', description: 'Bright, cozy classrooms with learning centers, reading nooks, and child-sized everything.', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600' },
  { name: 'Movement Studio', description: 'Soft-floored space for music, dance, yoga, and gross motor activities.', image: 'https://images.unsplash.com/photo-1571210862729-78a52d3779a2?w=600' },
];

const tuitionData = {
  programName: 'Early Years',
  tuitionRange: { min: 10000, max: 12000, currency: 'USD', period: 'per academic year' },
  includes: ['All learning materials and supplies', 'Healthy snacks and lunch', 'Specialist classes (Music, Art, PE)', 'Extended care until 4:00 PM', 'Diapers and rest supplies', 'Parent education workshops'],
};

const relatedLinksData = {
  otherAgeGroups: [
    { name: 'Primary Years', ageRange: '6-12', href: '/primary', variant: 'primary' as const },
    { name: 'High School', ageRange: '13-18', href: '/high-school', variant: 'high' as const },
  ],
  admissionsLinks: [
    { title: 'Book a Tour', description: 'Visit our Early Years campus.', href: '/book-tour', icon: 'calendar' as const },
    { title: 'Apply Now', description: 'Begin your application.', href: '/apply', icon: 'file' as const },
    { title: 'Meet Our Team', description: 'Our caring educators.', href: '/faculty', icon: 'users' as const },
    { title: 'Parent Handbook', description: 'Everything you need to know.', href: '/resources/parent-handbook.pdf', icon: 'graduation' as const },
  ],
};

const EarlyYears = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <AgeGroupHero
        ageRange="2–6"
        title="Early Years"
        subtitle="Safe to Explore"
        description="Where little ones take their first steps on a lifelong journey of discovery. We nurture curious minds in a warm, play-based environment designed for wonder."
        image="https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=1600"
        variant="early"
        breadcrumb={[
          { label: 'Programs', href: '#' },
          { label: 'Early Years', href: '/early-years' },
        ]}
      />

      <CurriculumTabs
        title="Learning Through Play"
        subtitle="Our unified early years curriculum lays the foundation for all future learning through joyful, purposeful play."
        paths={curriculumPaths}
        variant="early"
      />

      <PhilosophySection
        variant="early"
        competeMeaning={philosophyData.competeMeaning}
        developmentalFocus={philosophyData.developmentalFocus}
        quote={philosophyData.quote}
      />

      <DayInLife
        variant="early"
        schedule={scheduleData}
        images={scheduleImages}
      />

      <SupportSystem
        title="How We Care for Little Learners"
        subtitle="Every aspect of our early years program is designed around what young children need to thrive."
        items={supportItems}
        variant="early"
      />

      <FeaturedEducators
        title="Meet Our Early Years Team"
        subtitle="Warm, experienced educators who understand the unique needs of young children."
        educators={educators}
        variant="early"
      />

      <FacilitiesPreview
        variant="early"
        facilities={facilitiesData}
        campusLink="/campus/early-years"
        campusName="Early Years Campus"
      />

      <TuitionPreview
        variant="early"
        programName={tuitionData.programName}
        tuitionRange={tuitionData.tuitionRange}
        includes={tuitionData.includes}
      />

      <AgeGroupCTA ageGroup="Early Years" variant="early" />

      <RelatedLinks
        currentVariant="early"
        otherAgeGroups={relatedLinksData.otherAgeGroups}
        admissionsLinks={relatedLinksData.admissionsLinks}
      />

      <Footer />
    </div>
  );
};

export default EarlyYears;
