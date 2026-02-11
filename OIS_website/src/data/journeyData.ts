export type Phase = 'early' | 'primary' | 'high';
export type Pathway = 'unified' | 'russian' | 'ib';

export interface Milestone {
  id: number;
  age: string;
  title: string;
  subtitle: string;
  phase: Phase;
  pathway: Pathway;
  description: string;
  learningFocus: string[];
  parentObservations: string[];
  supportApproach: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface PhaseInfo {
  id: Phase;
  name: string;
  tagline: string;
  ageRange: string;
  color: string;
}

export interface PathwayInfo {
  id: Pathway;
  name: string;
  description: string;
}

export const pathways: PathwayInfo[] = [
  {
    id: 'russian',
    name: 'Russian Section',
    description: 'Systematic knowledge building with cultural continuity',
  },
  {
    id: 'ib',
    name: 'IB Programme',
    description: 'Inquiry-driven learning with global perspective',
  },
];

export const phases: PhaseInfo[] = [
  {
    id: 'early',
    name: 'Early Years',
    tagline: 'Finding My Voice',
    ageRange: 'Ages 2-6',
    color: 'journey-early',
  },
  {
    id: 'primary',
    name: 'Primary Years',
    tagline: 'Building My Foundation',
    ageRange: 'Ages 6-12',
    color: 'journey-primary',
  },
  {
    id: 'high',
    name: 'High School Years',
    tagline: 'Becoming Myself',
    ageRange: 'Ages 13-18',
    color: 'journey-high',
  },
];

// Unified Early Years milestones (ages 2-6) - shared experience
export const unifiedMilestones: Milestone[] = [
  {
    id: 1,
    age: '2-3',
    title: 'Feeling Safe to Explore',
    subtitle: 'Discovering the world with trusted adults nearby',
    phase: 'early',
    pathway: 'unified',
    description: 'At this foundational stage, children develop trust and curiosity in a nurturing environment. With supportive adults nearby, they begin their first adventures in learning through guided play and sensory exploration.',
    learningFocus: [
      'Building secure attachments with caregivers',
      'Sensory exploration through tactile play',
      'Language development through songs and stories',
      'Motor skills via structured play activities',
    ],
    parentObservations: [
      'Growing comfort with classroom routines',
      'Increased willingness to separate from parents',
      'Emerging interest in other children',
      'First signs of independent exploration',
    ],
    supportApproach: 'Our educators maintain a 1:4 ratio, ensuring every child feels seen and supported. Daily communication with parents keeps everyone aligned on progress and celebrations.',
    testimonial: {
      quote: "Watching Maya come out of her shell in those first months was magical. She went from clinging to my leg to running to greet her teachers.",
      author: 'Sarah Chen',
      role: 'Parent, Class of 2035',
    },
  },
  {
    id: 2,
    age: '3-4',
    title: 'First Independent Choices',
    subtitle: 'Making decisions and expressing preferences',
    phase: 'early',
    pathway: 'unified',
    description: 'Children begin exercising agency in meaningful ways—choosing activities, expressing preferences, and taking small responsibilities. This is where the seeds of self-directed learning are planted.',
    learningFocus: [
      'Decision-making through structured choices',
      'Emotional vocabulary development',
      'Creative expression through art and movement',
      'Early conflict resolution skills',
    ],
    parentObservations: [
      'Strong opinions about activities and interests',
      'Beginning to negotiate with peers',
      'Pride in completing tasks independently',
      'Questions becoming more frequent',
    ],
    supportApproach: 'We offer structured choice within safe boundaries, allowing children to practice decision-making while educators observe and gently guide when needed.',
  },
  {
    id: 3,
    age: '4-5',
    title: 'Building Friendships Your Way',
    subtitle: 'Social confidence through authentic connections',
    phase: 'early',
    pathway: 'unified',
    description: 'Social development takes center stage as children form their first meaningful friendships. They learn to navigate relationships, share experiences, and develop empathy through daily interactions.',
    learningFocus: [
      'Collaborative play and sharing',
      'Empathy and perspective-taking',
      'Pre-literacy and phonemic awareness',
      'Number sense and early mathematics',
    ],
    parentObservations: [
      'Specific friends becoming important',
      'Role-playing and imaginative scenarios',
      'Increased empathy for others\' feelings',
      'Growing vocabulary for emotions',
    ],
    supportApproach: 'Teachers facilitate friendship-building through carefully designed group activities while honoring each child\'s social style—whether they\'re natural leaders or thoughtful observers.',
  },
  {
    id: 4,
    age: '5-6',
    title: 'Ready to Ask Big Questions',
    subtitle: 'Social confidence and curiosity established',
    phase: 'early',
    pathway: 'unified',
    description: 'The transition year bridges early childhood and structured learning. Children develop the social confidence, attention span, and genuine curiosity that will serve them throughout their academic journey.',
    learningFocus: [
      'Reading readiness and emergent writing',
      'Mathematical foundations and logical thinking',
      'Scientific inquiry through observation',
      'Extended project work',
    ],
    parentObservations: [
      'Sustained focus on preferred activities',
      'Leadership emerging in group settings',
      'Self-correction and persistence when challenged',
      'Excitement about "big kid" learning',
    ],
    supportApproach: 'Kindergarten teachers work closely with primary educators to ensure smooth transitions, sharing insights about each child\'s learning style and strengths.',
    testimonial: {
      quote: "By the end of kindergarten, James was reading to his little sister. But more importantly, he loved learning for learning's sake.",
      author: 'Michael Torres',
      role: 'Parent, Class of 2034',
    },
  },
];

// Russian Section milestones (ages 6-18)
export const russianMilestones: Milestone[] = [
  {
    id: 5,
    age: '6-8',
    title: 'Mastering the Fundamentals',
    subtitle: 'Building systematic knowledge foundations',
    phase: 'primary',
    pathway: 'russian',
    description: 'The early primary years establish rigorous academic foundations through structured, sequential learning. Children develop strong literacy in Russian and English while building mathematical fluency.',
    learningFocus: [
      'Dual-language literacy development',
      'Systematic mathematics progression',
      'Russian cultural studies and literature',
      'Structured study habits and routines',
    ],
    parentObservations: [
      'Clear progression in reading and writing',
      'Growing confidence with numbers',
      'Pride in cultural heritage',
      'Developing self-discipline',
    ],
    supportApproach: 'Our three-tier support system ensures every child masters each concept before moving forward. Regular assessments guide personalized intervention when needed.',
  },
  {
    id: 6,
    age: '9-10',
    title: 'Deepening Knowledge',
    subtitle: 'Connecting ideas across disciplines',
    phase: 'primary',
    pathway: 'russian',
    description: 'Middle primary brings deeper engagement with subject matter. Students develop analytical skills while maintaining the systematic approach that builds lasting understanding.',
    learningFocus: [
      'Advanced Russian language and literature',
      'Scientific method and experimentation',
      'Historical and geographical studies',
      'Problem-solving strategies',
    ],
    parentObservations: [
      'Independent homework completion',
      'Connections between subjects emerging',
      'Growing appreciation for Russian culture',
      'Resilience when facing challenges',
    ],
    supportApproach: 'We celebrate effort alongside achievement, helping students develop growth mindset while maintaining high academic standards.',
    testimonial: {
      quote: "The Russian Section gave Dmitri both academic excellence and a strong connection to our heritage. He's fluent in both languages and proud of both cultures.",
      author: 'Natalia Volkov',
      role: 'Parent, Class of 2031',
    },
  },
  {
    id: 7,
    age: '11-12',
    title: 'Preparing for Advanced Study',
    subtitle: 'Building readiness for high school rigor',
    phase: 'primary',
    pathway: 'russian',
    description: 'The transition years focus on developing the independent study skills and subject depth needed for high school success. Students take increasing ownership of their learning.',
    learningFocus: [
      'Advanced mathematics preparation',
      'Extended writing and research projects',
      'Laboratory science foundations',
      'Time management and organization',
    ],
    parentObservations: [
      'Self-directed study emerging',
      'Strong opinions about favorite subjects',
      'Managing multiple responsibilities',
      'Readiness for more challenge',
    ],
    supportApproach: 'Sixth-grade advisors work with each student on goal-setting and self-reflection, preparing them for the greater autonomy of high school.',
  },
  {
    id: 8,
    age: '13-14',
    title: 'Understanding Your Own Learning',
    subtitle: 'Metacognition and study mastery',
    phase: 'high',
    pathway: 'russian',
    description: 'Early high school brings focus on how students learn best. They develop sophisticated study strategies while engaging with increasingly complex subject matter.',
    learningFocus: [
      'Advanced Russian literature analysis',
      'Higher mathematics foundations',
      'Scientific reasoning and research',
      'Critical essay writing',
    ],
    parentObservations: [
      'Awareness of personal learning style',
      'Strategic approach to challenges',
      'Engaging with complex ideas',
      'Beginning to plan for the future',
    ],
    supportApproach: 'Every student has a dedicated advisor who meets weekly, providing both academic guidance and personal support during this transformative period.',
  },
  {
    id: 9,
    age: '15-16',
    title: 'Contributing Beyond the Classroom',
    subtitle: 'Service, leadership, and real-world application',
    phase: 'high',
    pathway: 'russian',
    description: 'Junior year brings opportunities to apply learning in meaningful contexts. Students engage in community service and leadership while maintaining academic excellence.',
    learningFocus: [
      'Russian State Examination preparation',
      'Advanced subject specialization',
      'Community service projects',
      'Leadership development',
    ],
    parentObservations: [
      'Clear sense of academic strengths',
      'Growing maturity and responsibility',
      'Engagement with community',
      'Planning for university pathways',
    ],
    supportApproach: 'Our university counseling program provides personalized guidance on Russian and international university options, balancing family goals with student interests.',
    testimonial: {
      quote: "The Russian Section prepared Sofia not just for exams, but for life. She was accepted to both Moscow State and UCL—a testament to the dual preparation.",
      author: 'Alexei Petrov',
      role: 'Parent, Class of 2027',
    },
  },
  {
    id: 10,
    age: '17-18',
    title: 'Ready for Any Future',
    subtitle: 'Dual diploma earned, confident in self',
    phase: 'high',
    pathway: 'russian',
    description: 'Senior year is the culmination of the Oxbridge journey. Students complete their dual diploma, secure university placements, and graduate as confident, capable young adults.',
    learningFocus: [
      'Russian State Examinations',
      'IB Diploma examinations',
      'Capstone projects and presentations',
      'University transition preparation',
    ],
    parentObservations: [
      'Mature handling of stress and deadlines',
      'Clear sense of identity and values',
      'Excitement about independence',
      'Gratitude for their educational journey',
    ],
    supportApproach: 'We prepare students for university life through practical workshops on everything from time management to mental health, ensuring they thrive beyond our walls.',
  },
];

// IB Programme milestones (ages 6-18)
export const ibMilestones: Milestone[] = [
  {
    id: 11,
    age: '6-8',
    title: 'Learning How to Learn',
    subtitle: 'Developing inquiry habits and discovering strengths',
    phase: 'primary',
    pathway: 'ib',
    description: 'The IB Primary Years Programme establishes inquiry as a way of thinking. Children learn to ask questions, explore ideas, and take action based on their discoveries.',
    learningFocus: [
      'Inquiry-based learning approaches',
      'Transdisciplinary themes exploration',
      'Learner profile development',
      'Bilingual literacy foundations',
    ],
    parentObservations: [
      'Questions driving learning',
      'Connections between home and school topics',
      'Growing international mindedness',
      'Enthusiasm for investigation',
    ],
    supportApproach: 'Our three-tier support system begins here—universal instruction, targeted interventions, and intensive support ensure every child progresses at their optimal pace.',
  },
  {
    id: 12,
    age: '9-10',
    title: 'Growing Through Inquiry',
    subtitle: 'Taking on challenges and developing resilience',
    phase: 'primary',
    pathway: 'ib',
    description: 'Middle primary deepens inquiry skills. Students tackle complex questions, learn that struggle is part of growth, and develop strategies for overcoming obstacles.',
    learningFocus: [
      'Extended inquiry projects',
      'Research skills development',
      'Collaborative investigation',
      'Reflection and self-assessment',
    ],
    parentObservations: [
      'Persistence with challenging problems',
      'Taking risks in learning',
      'Deeper, more meaningful friendships',
      'Beginning to self-advocate',
    ],
    supportApproach: 'We celebrate the inquiry process alongside discoveries, helping students develop a growth mindset. Regular reflection helps children recognize their own progress.',
    testimonial: {
      quote: "The IB approach transformed how Emma thinks. She doesn't just learn facts—she asks why, how, and what if. That curiosity will serve her forever.",
      author: 'Dr. Rebecca Liu',
      role: 'Parent, Class of 2032',
    },
  },
  {
    id: 13,
    age: '11-12',
    title: 'Finding Interests',
    subtitle: 'Passions emerge and self-direction increases',
    phase: 'primary',
    pathway: 'ib',
    description: 'The PYP Exhibition year brings everything together. Students identify genuine passions, design independent inquiries, and share their learning with the community.',
    learningFocus: [
      'PYP Exhibition project',
      'Independent research skills',
      'Presentation and communication',
      'MYP transition preparation',
    ],
    parentObservations: [
      'Strong opinions about interests',
      'Self-motivated investigation',
      'Global awareness growing',
      'Excitement about MYP',
    ],
    supportApproach: 'The PYP Exhibition is student-led with teacher mentorship, developing the independence needed for the Middle Years Programme.',
  },
  {
    id: 14,
    age: '13-14',
    title: 'Asking Big Questions',
    subtitle: 'Identity exploration and expanding worldview',
    phase: 'high',
    pathway: 'ib',
    description: 'The MYP opens new intellectual vistas. Students engage with global issues, question assumptions, and develop the critical thinking central to IB education.',
    learningFocus: [
      'IB Middle Years Programme foundations',
      'Interdisciplinary connections',
      'Global contexts exploration',
      'Service learning introduction',
    ],
    parentObservations: [
      'Engaging with current events',
      'Questioning assumptions',
      'Developing personal values',
      'International perspective growing',
    ],
    supportApproach: 'Every student has a dedicated advisor who meets weekly, providing both academic guidance and personal support during this transformative period.',
    testimonial: {
      quote: "The MYP challenged Alex to think globally. He came home debating ethics and philosophy—it was exhausting and wonderful. He was learning to think.",
      author: 'Jennifer & Mark Williams',
      role: 'Parents, Class of 2028',
    },
  },
  {
    id: 15,
    age: '15-16',
    title: 'Discovering Purpose',
    subtitle: 'Passions crystallize and meaningful projects emerge',
    phase: 'high',
    pathway: 'ib',
    description: 'The Personal Project and transition to Diploma Programme bring focus and purpose. Students identify their Plan A, B, and C while developing skills universities value most.',
    learningFocus: [
      'MYP Personal Project',
      'DP course selection and preparation',
      'Extended Essay planning',
      'CAS project development',
    ],
    parentObservations: [
      'Clear articulation of future goals',
      'Self-directed passion projects',
      'Sophisticated time management',
      'Comfort with complexity',
    ],
    supportApproach: 'Our university counseling program begins in earnest, with personalized guidance on course selection, standardized testing, and application strategy.',
  },
  {
    id: 16,
    age: '17-18',
    title: 'Ready for Anything',
    subtitle: 'Dual diploma earned, confident in self',
    phase: 'high',
    pathway: 'ib',
    description: 'The IB Diploma year is the culmination of the inquiry journey. Students complete their dual diploma, secure university placements, and graduate as globally-minded young adults.',
    learningFocus: [
      'IB Diploma examinations',
      'Extended Essay completion',
      'Theory of Knowledge synthesis',
      'CAS portfolio reflection',
    ],
    parentObservations: [
      'Mature handling of complexity',
      'Clear sense of identity and values',
      'International perspective',
      'Ready for global opportunities',
    ],
    supportApproach: 'We prepare students for university life worldwide through practical workshops and personalized counseling, ensuring they thrive anywhere their path takes them.',
    testimonial: {
      quote: "At graduation, I didn't just see my daughter receive a diploma. I saw a confident, curious, compassionate global citizen. That's the IB difference.",
      author: 'Dr. Patricia Okonkwo',
      role: 'Parent, Class of 2024',
    },
  },
];

// Helper function to get milestones for a specific pathway
export const getMilestonesForPathway = (pathway: 'russian' | 'ib'): Milestone[] => {
  const pathwayMilestones = pathway === 'russian' ? russianMilestones : ibMilestones;
  return [...unifiedMilestones, ...pathwayMilestones];
};

// Get the branching point index (where pathways diverge)
export const BRANCHING_INDEX = unifiedMilestones.length;
