export interface TeamMember {
  name: string;
  role: string;
  photo?: string;
  qualifications?: string[];
  specializations?: string[];
  bio?: string;
}

export const leadership: TeamMember[] = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Head of School',
    bio: 'With over 20 years of experience in international education, Dr. Chen leads Oxbridge with a vision centered on student agency and holistic development. She previously served as Deputy Head at an IB World School in Singapore.',
    qualifications: ['Ed.D. International Education, University of Bath', 'M.A. Educational Leadership, Columbia University'],
    specializations: ['School Leadership', 'IB Curriculum', 'Strategic Planning'],
  },
  {
    name: 'James Harrington',
    role: 'Deputy Head of School',
    bio: 'James brings a wealth of experience from leading schools across Southeast Asia and Central Asia. He oversees academic quality, teacher development, and community partnerships.',
    qualifications: ['M.Ed. Curriculum & Instruction, University of Melbourne', 'PGCE, University of Cambridge'],
    specializations: ['Academic Standards', 'Teacher Training', 'Community Engagement'],
  },
  {
    name: 'Nilufar Karimova',
    role: 'Director of Admissions',
    bio: 'Nilufar ensures every family feels welcomed and informed throughout the admissions journey. She is passionate about matching each child with the right program for their developmental stage.',
    qualifications: ['M.A. Education Management, Westminster International University'],
    specializations: ['Family Relations', 'Enrollment Strategy', 'Student Transitions'],
  },
];

export const earlyYearsTeam: TeamMember[] = [
  {
    name: 'Anna Petrova',
    role: 'Head of Early Years',
    qualifications: ['M.Ed. Early Childhood, University of London'],
    specializations: ['Reggio Emilia', 'Play-Based Learning', 'Child Psychology'],
    bio: 'Anna creates nurturing environments where the youngest learners build confidence through guided exploration and creative play.',
  },
  {
    name: 'Dilnoza Rashidova',
    role: 'Early Years Educator',
    specializations: ['Montessori', 'Bilingual Education'],
  },
  {
    name: 'Michael Torres',
    role: 'Early Years Educator',
    specializations: ['Sensory Learning', 'Music & Movement'],
  },
];

export const primaryTeam: TeamMember[] = [
  {
    name: 'David Kim',
    role: 'Head of Primary',
    qualifications: ['M.A. Primary Education, University of Sydney', 'IB PYP Certification'],
    specializations: ['PYP', 'Inquiry-Based Learning', 'STEM'],
    bio: 'David fosters a collaborative learning culture where students develop critical thinking skills and a love for discovery.',
  },
  {
    name: 'Gulnara Aliyeva',
    role: 'Primary Teacher – Languages',
    specializations: ['Multilingual Education', 'Literacy Development'],
  },
  {
    name: 'Robert Johnson',
    role: 'Primary Teacher – Sciences',
    specializations: ['Hands-On Science', 'Environmental Education'],
  },
  {
    name: 'Sevara Umarova',
    role: 'Primary Teacher – Mathematics',
    specializations: ['Differentiated Math', 'Growth Mindset'],
  },
];

export const highSchoolTeam: TeamMember[] = [
  {
    name: 'Dr. Alexander Volkov',
    role: 'Head of High School',
    qualifications: ['Ph.D. Mathematics, Moscow State University', 'IB DP Examiner'],
    specializations: ['IB Diploma', 'University Preparation', 'Mathematics'],
    bio: 'Dr. Volkov prepares students for top universities worldwide, combining academic rigor with mentorship and personal guidance.',
  },
  {
    name: 'Emily Nguyen',
    role: 'IB Sciences Coordinator',
    specializations: ['IB Biology', 'IB Chemistry', 'Lab Research'],
  },
  {
    name: 'Jasur Toshmatov',
    role: 'Humanities & Social Sciences',
    specializations: ['IB History', 'Theory of Knowledge'],
  },
  {
    name: 'Olga Smirnova',
    role: 'Languages & Literature',
    specializations: ['IB English', 'Russian Literature', 'Creative Writing'],
  },
];

export const supportTeam: TeamMember[] = [
  {
    name: 'Dr. Maria Gonzalez',
    role: 'School Counselor',
    qualifications: ['Psy.D. Child Psychology, University of Barcelona'],
    specializations: ['Social-Emotional Learning', 'Student Wellbeing'],
    bio: 'Dr. Gonzalez provides compassionate support for students navigating academic, social, and emotional challenges.',
  },
  {
    name: 'Kamol Ibragimov',
    role: 'Learning Support Specialist',
    specializations: ['Differentiated Learning', 'EAL Support'],
  },
  {
    name: 'Linda Park',
    role: 'University & Careers Counselor',
    specializations: ['University Applications', 'Career Guidance', 'Scholarship Support'],
  },
];
