export interface ParentWorry {
  id: string;
  worry: string;
  subtext: string;
  reassurance: string;
  details: string[];
  cta?: {
    text: string;
    action: string;
  };
}

export const parentWorries: ParentWorry[] = [
  {
    id: 'struggle-academically',
    worry: "What if my child struggles academically?",
    subtext: "Every learner has their own pace",
    reassurance: "We see struggle as information, not failure. Our small class sizes mean teachers notice when a child needs support — often before the child does.",
    details: [
      "Dedicated learning support specialists available across all grades",
      "Personalized learning plans developed collaboratively with parents",
      "Regular progress check-ins beyond standard report cards",
      "Peer tutoring programs that benefit both helper and helped"
    ],
    cta: {
      text: "Learn about our support approach",
      action: "#support"
    }
  },
  {
    id: 'not-sure-ib',
    worry: "What if we're not sure about IB vs Russian curriculum?",
    subtext: "It's a significant choice — we're here to help",
    reassurance: "Most families feel this uncertainty. That's why we offer pathway counseling before you commit, and flexibility to adjust if the initial choice doesn't feel right.",
    details: [
      "One-on-one pathway consultations with our academic advisors",
      "Trial experiences in both programs during early years",
      "Transition support if you decide to switch tracks",
      "Both pathways lead to our dual diploma program"
    ],
    cta: {
      text: "Book a pathway consultation",
      action: "#consultation"
    }
  },
  {
    id: 'shy-child',
    worry: "What if my child is shy or introverted?",
    subtext: "Quiet confidence is still confidence",
    reassurance: "We celebrate different ways of participating. Our teachers are trained to create space for quieter voices, not just reward the loudest ones.",
    details: [
      "Small group activities where every voice matters",
      "Written and creative expression alternatives to oral presentations",
      "Quiet spaces and recharge zones throughout campus",
      "Social skills support without pressure to 'become extroverted'"
    ]
  },
  {
    id: 'behind-peers',
    worry: "What if my child falls behind their peers?",
    subtext: "Comparison is the thief of growth",
    reassurance: "We measure each child against their own previous self, not against classmates. Our 'compete with yourself' philosophy means progress is always celebrated.",
    details: [
      "Individual growth portfolios tracking personal development",
      "Mastery-based progression in core subjects",
      "No public rankings or competitive grading displays",
      "Celebration of effort and improvement, not just outcomes"
    ]
  },
  {
    id: 'wrong-fit',
    worry: "What if Oxbridge isn't the right fit?",
    subtext: "Finding the right school matters deeply",
    reassurance: "We'd rather you find the right fit — even if it's not us — than enroll a family who won't thrive here. Our admissions process is designed for mutual discovery.",
    details: [
      "Extended campus visits and classroom observation opportunities",
      "Trial days where your child experiences actual lessons",
      "Honest conversations about whether our approach matches your values",
      "Connections to alternative schools if we're not the right match"
    ],
    cta: {
      text: "Schedule a discovery visit",
      action: "#visit"
    }
  },
  {
    id: 'university-preparation',
    worry: "What if this approach won't prepare them for university?",
    subtext: "The real world values more than test scores",
    reassurance: "Our graduates consistently outperform in university because they've learned how to learn, not just what to memorize. Self-directed learners adapt to any academic challenge.",
    details: [
      "98% university acceptance rate across top global institutions",
      "IB diploma recognized by universities in 150+ countries",
      "Strong track record with Oxbridge, Ivy League, and European universities",
      "Plan A/B/C counseling ensures multiple pathways to success"
    ]
  },
  {
    id: 'social-challenges',
    worry: "What if my child has social challenges?",
    subtext: "Every child deserves to belong",
    reassurance: "Our student life team actively cultivates belonging. We don't leave social dynamics to chance — we design environments where diverse children find their people.",
    details: [
      "Dedicated counselors trained in childhood social development",
      "Interest-based clubs that connect children across grades",
      "Buddy systems for new students and during transitions",
      "Proactive anti-bullying culture, not just reactive policies"
    ]
  },
  {
    id: 'special-needs',
    worry: "What if my child has learning differences?",
    subtext: "Different minds, different paths to brilliance",
    reassurance: "We see learning differences as different operating systems, not deficits. Our inclusion specialists work alongside classroom teachers to ensure every child can access the curriculum their way.",
    details: [
      "Full-time learning support coordinators on staff",
      "Individualized education plans developed with specialists",
      "Assistive technology and alternative assessment options",
      "Staff training in diverse learning needs and neurodiversity"
    ],
    cta: {
      text: "Discuss your child's needs",
      action: "#inclusion"
    }
  }
];
