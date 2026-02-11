export interface StudentVoiceData {
  id: string;
  name: string;
  grade: string;
  question: string;
  context: 'early' | 'primary' | 'high' | 'general';
  audioSrc?: string;
}

export const studentVoices: StudentVoiceData[] = [
  // Early Years voices
  {
    id: 'voice-1',
    name: 'Mila',
    grade: 'Age 5',
    question: 'What do you love about learning here?',
    context: 'early',
  },
  {
    id: 'voice-2',
    name: 'Leo',
    grade: 'Age 4',
    question: 'What is your favorite thing to do at school?',
    context: 'early',
  },

  // Primary Years voices
  {
    id: 'voice-3',
    name: 'Sofia',
    grade: 'Grade 4',
    question: 'What did you discover about yourself this year?',
    context: 'primary',
  },
  {
    id: 'voice-4',
    name: 'Alexander',
    grade: 'Grade 6',
    question: 'How do your teachers help you when something is hard?',
    context: 'primary',
  },
  {
    id: 'voice-5',
    name: 'Emma',
    grade: 'Grade 5',
    question: 'What project are you most proud of?',
    context: 'primary',
  },

  // High School voices
  {
    id: 'voice-6',
    name: 'Dmitri',
    grade: 'Grade 10',
    question: 'What do you love about learning here?',
    context: 'high',
  },
  {
    id: 'voice-7',
    name: 'Isabella',
    grade: 'Grade 11',
    question: 'How has Oxbridge helped you find your passion?',
    context: 'high',
  },
  {
    id: 'voice-8',
    name: 'Marcus',
    grade: 'Grade 12',
    question: 'What advice would you give to younger students?',
    context: 'high',
  },

  // General/featured voices
  {
    id: 'voice-9',
    name: 'Anastasia',
    grade: 'Grade 9',
    question: 'What makes Oxbridge different?',
    context: 'general',
  },
  {
    id: 'voice-10',
    name: 'James',
    grade: 'Grade 8',
    question: 'What surprised you about yourself this year?',
    context: 'general',
  },
];

export const getVoicesByContext = (context: StudentVoiceData['context']): StudentVoiceData[] => {
  return studentVoices.filter(voice => voice.context === context);
};

export const getRandomVoice = (context?: StudentVoiceData['context']): StudentVoiceData => {
  const voices = context ? getVoicesByContext(context) : studentVoices;
  return voices[Math.floor(Math.random() * voices.length)];
};
