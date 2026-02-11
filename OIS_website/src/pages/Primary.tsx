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
import { 
  BookOpen, Brain, Globe, Compass, HeartHandshake, Award,
} from 'lucide-react';

const curriculumPaths = [
  {
    id: 'ib',
    name: 'IB Primary Years Programme',
    shortName: 'IB Pathway',
    description: 'The IB PYP develops internationally minded students who embrace learning through inquiry. Students explore six transdisciplinary themes while developing skills across all subject areas through student-led investigations.',
    highlights: [
      'Inquiry-based, concept-driven learning',
      'Six transdisciplinary themes connecting subjects',
      'Student agency and voice in learning',
      'Exhibition project in Year 6 showcasing learning',
      'Strong focus on international mindedness',
      'Approaches to learning skills explicitly taught',
    ],
    outcomes: [
      'Become confident, self-directed inquirers',
      'Develop strong critical thinking and research skills',
      'Build global awareness and intercultural understanding',
      'Master foundational academics across all subjects',
      'Prepare seamlessly for IB Middle Years Programme',
    ],
    color: 'ib' as const,
  },
  {
    id: 'russian',
    name: 'Russian National Curriculum',
    shortName: 'Russian Pathway',
    description: 'Our Russian pathway follows the rigorous Russian national curriculum, known worldwide for its strong foundation in mathematics, sciences, and systematic skill development. Students receive a thorough, structured education that prepares them for academic excellence.',
    highlights: [
      'Strong mathematical foundations and problem-solving',
      'Systematic, scaffolded skill development',
      'Rich literature and language arts program',
      'Comprehensive science education from Grade 1',
      'Regular assessments ensuring mastery',
      'Full Russian language and cultural immersion',
    ],
    outcomes: [
      'Excel in mathematics and logical reasoning',
      'Build strong foundational knowledge across subjects',
      'Develop disciplined study habits and work ethic',
      'Master Russian language at native level',
      'Prepare for continuation in Russian secondary education',
    ],
    color: 'russian' as const,
  },
];

const philosophyData = {
  competeMeaning: 'At this age, children are ready to set their own goals and track their progress. We help them understand that growth isn\'t about being "the best" — it\'s about becoming better than yesterday. Each student maintains a personal portfolio where they can see their own journey unfold.',
  developmentalFocus: [
    {
      title: 'Building Agency',
      description: 'Students learn to make choices about their learning, set personal goals, and take responsibility for their growth.',
    },
    {
      title: 'Academic Foundation',
      description: 'Core literacy, numeracy, and scientific thinking skills are developed through engaging, hands-on experiences.',
    },
    {
      title: 'Social Intelligence',
      description: 'Collaborative projects and peer relationships teach empathy, conflict resolution, and teamwork.',
    },
  ],
  quote: {
    text: 'The greatest sign of success is when a child says "I want to try again" after making a mistake.',
    attribution: 'Maria Kuznetsova, Primary Years Coordinator',
  },
};

const scheduleData = [
  { time: '8:00 AM', activity: 'Morning Welcome', description: 'Greeting, attendance, and sharing time to start the day connected.', icon: 'sunrise' as const },
  { time: '8:30 AM', activity: 'Core Learning Block', description: 'Focused instruction in literacy or mathematics with hands-on activities.', icon: 'book' as const },
  { time: '10:30 AM', activity: 'Snack & Movement', description: 'Healthy snack followed by outdoor play or structured physical activity.', icon: 'coffee' as const },
  { time: '11:00 AM', activity: 'Inquiry & Discovery', description: 'Project-based learning exploring our current unit of inquiry.', icon: 'users' as const },
  { time: '12:30 PM', activity: 'Lunch & Recess', description: 'Family-style lunch followed by free play and socialization.', icon: 'apple' as const },
  { time: '1:30 PM', activity: 'Specials', description: 'Art, music, PE, or language classes with specialist teachers.', icon: 'palette' as const },
  { time: '3:00 PM', activity: 'Reflection & Dismissal', description: 'Daily reflection, homework review, and organized dismissal.', icon: 'moon' as const },
];

const scheduleImages = [
  { src: 'https://images.unsplash.com/photo-503676260728-1c00da094a0b?w=800', alt: 'Students collaborating on a project' },
  { src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=600', alt: 'Child reading in the library' },
  { src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600', alt: 'Science experiment activity' },
];

const supportItems = [
  { icon: BookOpen, title: 'Differentiated Learning', description: 'Teachers adapt instruction to meet each child where they are, with extension activities for those ready for more challenge.' },
  { icon: Brain, title: 'Learning Support', description: 'Our learning support specialists work alongside classroom teachers to ensure every student can access the curriculum.' },
  { icon: Globe, title: 'English Language Support', description: 'EAL teachers provide targeted support for students developing English proficiency, ensuring they thrive academically.' },
  { icon: Compass, title: 'Enrichment Programs', description: 'After-school clubs, competitions, and special projects extend learning beyond the classroom in areas of interest.' },
  { icon: HeartHandshake, title: 'Social-Emotional Learning', description: 'Our counselors lead programs building friendship skills, emotional regulation, and conflict resolution.' },
  { icon: Award, title: 'Gifted & Talented', description: 'Advanced learners receive differentiated challenges, mentorship opportunities, and access to special programs.' },
];

const educators = [
  { id: '1', name: 'Dr. Mikhail Volkov', role: 'Head of Primary', credentials: 'Ph.D. Education', bio: 'Mikhail leads our primary division with a passion for developing the whole child — academically, socially, and emotionally.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600' },
  { id: '2', name: 'Ms. Emily Richards', role: 'IB PYP Coordinator', credentials: 'IB Workshop Leader', bio: 'Emily guides our inquiry-based approach, helping teachers design learning experiences that ignite student curiosity.', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600' },
  { id: '3', name: 'Mr. Rustam Alimov', role: 'Grade 4 Homeroom Teacher', credentials: '12 Years Experience', bio: 'Rustam\'s classroom buzzes with energy as students collaborate, investigate, and celebrate their learning together.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600' },
];

const facilitiesData = [
  { name: 'Primary Classrooms', description: 'Bright, flexible spaces designed for collaborative learning with reading corners and maker areas.', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600' },
  { name: 'STEAM Lab', description: 'Hands-on science, technology, and art exploration with age-appropriate tools and materials.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600' },
  { name: 'Library & Media Center', description: 'A welcoming space for reading, research, and digital literacy with over 10,000 books.', image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600' },
];

const tuitionData = {
  programName: 'Primary Years',
  tuitionRange: { min: 12000, max: 15000, currency: 'USD', period: 'per academic year' },
  includes: ['All core curriculum materials', 'Specialist classes (Art, Music, PE)', 'Learning support services', 'Field trips and excursions', 'After-school supervision until 4:30 PM', 'School lunch program'],
};

const relatedLinksData = {
  otherAgeGroups: [
    { name: 'Early Years', ageRange: '2-6', href: '/early-years', variant: 'early' as const },
    { name: 'High School', ageRange: '13-18', href: '/high-school', variant: 'high' as const },
  ],
  admissionsLinks: [
    { title: 'Book a Tour', description: 'See our campus and meet our teachers.', href: '/book-tour', icon: 'calendar' as const },
    { title: 'Apply Now', description: 'Start your application today.', href: '/apply', icon: 'file' as const },
    { title: 'Meet Our Team', description: 'Learn about our faculty.', href: '/faculty', icon: 'users' as const },
    { title: 'Curriculum Guide', description: 'Download detailed information.', href: '/resources/curriculum-guide.pdf', icon: 'graduation' as const },
  ],
};

const Primary = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <AgeGroupHero
        ageRange="6–12"
        title="Primary School"
        subtitle="Growing Together"
        description="Where curious minds become confident learners. We build strong foundations through engaging, challenging education that celebrates each child's unique potential."
        image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600"
        variant="primary"
        breadcrumb={[
          { label: 'Programs', href: '#' },
          { label: 'Primary School', href: '/primary' },
        ]}
      />

      <CurriculumTabs
        title="Two Pathways, One Vision"
        subtitle="Choose the curriculum that best fits your child's future goals. Both pathways share our commitment to developing well-rounded, capable learners."
        paths={curriculumPaths}
        variant="primary"
      />

      <PhilosophySection
        variant="primary"
        competeMeaning={philosophyData.competeMeaning}
        developmentalFocus={philosophyData.developmentalFocus}
        quote={philosophyData.quote}
      />

      <DayInLife
        variant="primary"
        schedule={scheduleData}
        images={scheduleImages}
      />

      <SupportSystem
        title="Supporting Every Learner"
        subtitle="From classroom differentiation to specialized support, we ensure every child can reach their potential."
        items={supportItems}
        variant="primary"
      />

      <FeaturedEducators
        title="Meet Our Primary Teachers"
        subtitle="Experienced educators who inspire a love of learning while maintaining high academic standards."
        educators={educators}
        variant="primary"
      />

      <FacilitiesPreview
        variant="primary"
        facilities={facilitiesData}
        campusLink="/campus/main"
        campusName="Main Campus"
      />

      <TuitionPreview
        variant="primary"
        programName={tuitionData.programName}
        tuitionRange={tuitionData.tuitionRange}
        includes={tuitionData.includes}
      />

      <AgeGroupCTA ageGroup="Primary School" variant="primary" />

      <RelatedLinks
        currentVariant="primary"
        otherAgeGroups={relatedLinksData.otherAgeGroups}
        admissionsLinks={relatedLinksData.admissionsLinks}
      />

      <Footer />
    </div>
  );
};

export default Primary;
