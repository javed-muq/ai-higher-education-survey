export const POPULAR_UNIVERSITIES_PUNJAB = [
  'University of Gujrat (UOG)',
  'University of the Punjab (PU), Lahore',
  'Lahore University of Management Sciences (LUMS)',
  'Government College University (GCU), Lahore',
  'University of Engineering and Technology (UET), Lahore',
  'National University of Sciences & Technology (NUST)',
  'COMSATS University Islamabad (Lahore Campus)',
  'Bahauddin Zakariya University (BZU), Multan',
  'The Islamia University of Bahawalpur (IUB)',
  'University of Agriculture, Faisalabad (UAF)',
  'Government College University, Faisalabad (GCUF)',
  'Rawalpindi Medical University (RMU)',
  'Fatima Jinnah Women University (FJWU), Rawalpindi',
  'University of Sargodha (UOS)',
  'University of Central Punjab (UCP), Lahore',
  'University of Management and Technology (UMT), Lahore',
  'Kinnaird College for Women, Lahore',
  'National College of Arts (NCA), Lahore',
  'Forman Christian College (FCCU), Lahore',
  'University of Sialkot (USKT)',
  'Information Technology University (ITU), Lahore',
  'Other Higher Education Institution'
];

export const TIPI_ITEMS = [
  { id: 'tipi1', statement: 'Extraverted, enthusiastic.' },
  { id: 'tipi2', statement: 'Critical, quarrelsome.' },
  { id: 'tipi3', statement: 'Dependable, self-disciplined.' },
  { id: 'tipi4', statement: 'Anxious, easily upset.' },
  { id: 'tipi5', statement: 'Open to new experiences, complex.' },
  { id: 'tipi6', statement: 'Reserved, quiet.' },
  { id: 'tipi7', statement: 'Sympathetic, warm.' },
  { id: 'tipi8', statement: 'Disorganized, careless.' },
  { id: 'tipi9', statement: 'Calm, emotionally stable.' },
  { id: 'tipi10', statement: 'Conventional, uncreative.' }
];

export const LIKERT_7_OPTIONS = [
  { value: 1, label: 'Disagree strongly' },
  { value: 2, label: 'Disagree moderately' },
  { value: 3, label: 'Disagree a little' },
  { value: 4, label: 'Neither agree nor disagree' },
  { value: 5, label: 'Agree a little' },
  { value: 6, label: 'Agree moderately' },
  { value: 7, label: 'Agree strongly' }
];

export const LIKERT_5_OPTIONS = [
  { value: 1, label: 'Strongly Disagree' },
  { value: 2, label: 'Disagree' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Agree' },
  { value: 5, label: 'Strongly Agree' }
];

export const CULTURE_PARTS = [
  {
    key: 'part1',
    title: 'Part 1: Dominant Characteristics',
    description: 'Please distribute 100 points among the following statements according to how similar each statement is to your institution.',
    options: {
      A: 'The institution is a very personal place. It is like an extended family. People seem to share a lot of themselves.',
      B: 'The institution is a very dynamic and entrepreneurial place. People are willing to stick their necks out and take risks.',
      C: 'The institution is a very results-oriented place. A major concern is getting the job done. People are very competitive and achievement oriented.',
      D: 'The institution is a very controlled and structured place. Formal procedures generally govern what people do.'
    }
  },
  {
    key: 'part2',
    title: 'Part 2: Organizational Leadership',
    description: 'Please distribute 100 points among the following statements according to how similar each statement is to your institution.',
    options: {
      A: 'The leadership in the institution is generally considered to exemplify mentoring, facilitating, or nurturing.',
      B: 'The leadership in the institution is generally considered to exemplify entrepreneurship, innovation, or risk taking.',
      C: 'The leadership in the institution is generally considered to exemplify a no-nonsense, aggressive, results-oriented focus.',
      D: 'The leadership in the institution is generally considered to exemplify coordination, organization, or smooth running.'
    }
  },
  {
    key: 'part3',
    title: 'Part 3: Management of Employees',
    description: 'Please distribute 100 points among the following statements according to how similar each statement is to your institution.',
    options: {
      A: 'Management style in the institution is characterized by teamwork, consensus, and participation.',
      B: 'Management style in the institution is characterized by individual risk taking, innovation, freedom, and uniqueness.',
      C: 'Management style in the institution is characterized by hard-driving competitiveness, high demands, and achievement.',
      D: 'Management style in the institution is characterized by security of employment, conformity, predictability, and stability.'
    }
  },
  {
    key: 'part4',
    title: 'Part 4: Organization Glue',
    description: 'Please distribute 100 points among the following statements according to how similar each statement is to your institution.',
    options: {
      A: 'The glue that holds the institution together is loyalty and mutual trust. Commitment to this institution runs high.',
      B: 'The glue that holds the institution together is commitment to innovation and development. There is an emphasis on being on the cutting edge.',
      C: 'The glue that holds the institution together is the emphasis on achievement and goal accomplishment.',
      D: 'The glue that holds the institution together is formal rules and policies. Maintaining a smooth-running institution is important.'
    }
  },
  {
    key: 'part5',
    title: 'Part 5: Strategic Emphasis',
    description: 'Please distribute 100 points among the following statements according to how similar each statement is to your institution.',
    options: {
      A: 'The institution has a clear vision and strategic plan for integrating AI technologies.',
      B: 'The institution prioritizes digital transformation and innovation in its strategic goals.',
      C: 'AI technologies are considered important for achieving the institution’s future objectives.',
      D: 'The institution allocates sufficient resources to support AI-related initiatives.'
    }
  },
  {
    key: 'part6',
    title: 'Part 6: Criteria of Success',
    description: 'Please distribute 100 points among the following statements according to how similar each statement is to your institution.',
    options: {
      A: 'The institution measures success by the effective use of AI technologies in academic and administrative processes.',
      B: 'The institution recognizes and rewards innovative use of AI technologies.',
      C: 'Successful implementation of AI initiatives is clearly communicated across the institution.',
      D: 'The institution evaluates the impact of AI technologies on teaching, learning, and research outcomes.'
    }
  }
];

export const TECH_SECTIONS = [
  {
    code: 'D1',
    title: 'Performance Expectancy (PE)',
    subtitle: 'Using AI technologies will help me improve my performance in academic or professional tasks.',
    items: [
      { id: 'pe1', code: 'PE1', statement: 'Using AI technologies enhances my effectiveness in academic/professional tasks.' },
      { id: 'pe2', code: 'PE2', statement: 'Using AI technologies increases my productivity.' },
      { id: 'pe3', code: 'PE3', statement: 'Using AI technologies improves the quality of my work.' },
      { id: 'pe4', code: 'PE4', statement: 'Using AI technologies helps me achieve better results in my studies/job responsibilities.' }
    ]
  },
  {
    code: 'D2',
    title: 'Effort Expectancy (EE)',
    subtitle: 'Using AI technologies is easy to use and requires less effort for me.',
    items: [
      { id: 'ee1', code: 'EE1', statement: 'I find AI technologies easy to use.' },
      { id: 'ee2', code: 'EE2', statement: 'Learning to use AI technologies is easy for me.' },
      { id: 'ee3', code: 'EE3', statement: 'Interacting with AI technologies does not require a lot of mental effort.' },
      { id: 'ee4', code: 'EE4', statement: 'I find it easy to become skillful at using AI technologies.' }
    ]
  },
  {
    code: 'D3',
    title: 'Social Influence (SI)',
    subtitle: 'People who are important to me think that I should use AI technologies.',
    items: [
      { id: 'si1', code: 'SI1', statement: 'People who are important to me think that I should use AI technologies.' },
      { id: 'si2', code: 'SI2', statement: 'People whose opinions I value encourage me to use AI technologies.' }
    ]
  },
  {
    code: 'D4',
    title: 'Facilitating Conditions (FC)',
    subtitle: 'I have the necessary resources, knowledge, and support available to use AI technologies.',
    items: [
      { id: 'fc1', code: 'FC1', statement: 'I have the necessary resources (e.g., devices, internet access, software) to use AI technologies.' },
      { id: 'fc2', code: 'FC2', statement: 'I have the necessary knowledge and skills to use AI technologies.' },
      { id: 'fc3', code: 'FC3', statement: 'I can get help or support when I face difficulties using AI technologies.' }
    ]
  }
];

export const BEHAVIORAL_INTENTION_ITEMS = [
  { id: 'bi1', code: 'BI1', statement: 'I intend to use AI technologies in my academic/professional work in the future.' },
  { id: 'bi2', code: 'BI2', statement: 'I plan to increase my use of AI technologies in the coming years.' }
];

export const TRUST_SECTIONS = [
  {
    code: 'F1',
    title: 'Competence (CMPTN)',
    subtitle: 'This section examines your perception of the competence and capability of AI technologies.',
    items: [
      { id: 'cmptn1', code: 'CMPTN1', statement: 'I believe AI technologies are capable of performing tasks effectively.' },
      { id: 'cmptn2', code: 'CMPTN2', statement: 'I believe AI technologies provide accurate results.' },
      { id: 'cmptn3', code: 'CMPTN3', statement: 'I believe AI technologies can handle complex tasks reliably.' },
      { id: 'cmptn4', code: 'CMPTN4', statement: 'I believe AI technologies are competent in supporting decision making.' }
    ]
  },
  {
    code: 'F2',
    title: 'Benevolence (BNVLN)',
    subtitle: 'This section examines your perception of the benevolence and good intentions of AI technologies.',
    items: [
      { id: 'bnvln1', code: 'BNVLN1', statement: 'I believe AI technologies are designed to benefit users like me.' },
      { id: 'bnvln2', code: 'BNVLN2', statement: 'I believe AI technologies take users’ well-being into consideration.' },
      { id: 'bnvln3', code: 'BNVLN3', statement: 'I believe AI technologies are developed with a concern for societal good.' }
    ]
  },
  {
    code: 'F3',
    title: 'Integrity (INTGRT)',
    subtitle: 'This section examines your perception of the integrity, transparency and fairness of AI technologies.',
    items: [
      { id: 'intgrt1', code: 'INTGRT1', statement: 'I believe AI technologies operate in a transparent manner.' },
      { id: 'intgrt2', code: 'INTGRT2', statement: 'I believe AI technologies provide unbiased results.' },
      { id: 'intgrt3', code: 'INTGRT3', statement: 'I believe AI technologies follow ethical principles and standards.' }
    ]
  },
  {
    code: 'F4',
    title: 'Behavioral Intentions toward AI (INTENT)',
    subtitle: 'This section examines your future behavioral intentions based on your trust in AI technologies.',
    items: [
      { id: 'intent1', code: 'INTENT1', statement: 'I am willing to rely on AI technologies for academic/professional tasks in the future.' },
      { id: 'intent2', code: 'INTENT2', statement: 'I would recommend the use of AI technologies to others (e.g., colleagues, friends).' },
      { id: 'intent3', code: 'INTENT3', statement: 'I expect to continue using AI technologies in the coming years.' }
    ]
  }
];
