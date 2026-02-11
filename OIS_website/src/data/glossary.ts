/**
 * Glossary definitions for educational terms.
 * Used by <GlossaryTerm> for inline tooltips.
 */
export const glossary = {
  IB: 'The International Baccalaureate — a globally recognized educational framework that emphasizes critical thinking, intercultural understanding, and holistic student development.',
  PYP: 'Primary Years Programme — the IB curriculum for ages 3–12 that uses inquiry-based learning to develop curious, caring, and internationally-minded students.',
  MYP: 'Middle Years Programme — the IB curriculum for ages 11–16 that connects academic study with real-world issues, building practical skills alongside subject knowledge.',
  DP: 'Diploma Programme — the IB curriculum for ages 16–19, widely regarded as one of the most rigorous and respected pre-university qualifications in the world.',
  'Student Agency': 'When students take ownership of their own learning — making choices, setting goals, and reflecting on their progress, rather than passively following instructions.',
  'Inquiry-Based Learning': 'A teaching approach where students learn by asking questions and investigating topics themselves, rather than being told facts to memorize.',
  'Reggio Emilia': 'An early childhood philosophy from Italy that views children as capable, curious learners and uses the environment as a "third teacher" alongside parents and educators.',
  Montessori: 'An educational approach that encourages self-directed learning through hands-on activities, mixed-age classrooms, and specially designed materials.',
  'Social-Emotional Learning': 'The process of developing self-awareness, empathy, and relationship skills — helping children understand emotions, resolve conflicts, and build healthy connections.',
  'Differentiated Learning': 'Adapting teaching methods and materials to meet each student\'s unique needs, strengths, and pace — so no child is left behind or held back.',
  'Formative Assessment': 'Ongoing, informal checks on student understanding during learning — not to grade, but to help teachers adjust instruction and support each child\'s progress.',
  CIS: 'Council of International Schools — a global accreditation body that certifies schools meeting the highest international standards in education quality and student wellbeing.',
  'Dual Diploma': 'Graduating with two recognized qualifications simultaneously — in our case, both the IB Diploma and the Russian national certificate, opening doors to universities worldwide.',
  'Compete With Yourself': 'Our philosophy that each child\'s growth is measured against their own starting point — not compared to classmates — building intrinsic motivation and resilience.',
} as const;

export type GlossaryKey = keyof typeof glossary;
