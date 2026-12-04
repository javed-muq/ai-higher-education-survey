export interface Demographics {
  universityName: string;
  gender: 'Male' | 'Female' | 'Prefer not to say' | '';
  ageGroup: 'Below 20 years' | '20–29 years' | '30–39 years' | '40–49 years' | '50 years and above' | '';
  respondentGroup: 'Student' | 'Faculty Member' | 'Administrative Staff' | '';
  institutionType: 'Public' | 'Private' | '';
  qualification: 'Intermediate' | "Bachelor's" | "Master's" | 'MPhil/MS' | 'PhD' | 'Other' | '';
  qualificationOther?: string;
  yearsExperience: 'Less than 1 year' | '1–5 years' | '6–10 years' | '11–15 years' | 'More than 15 years' | '';
  aiExperience: 'No experience' | 'Less than 1 year' | '1–3 years' | '4–5 years' | 'More than 5 years' | '';
  aiFrequency: 'Never' | 'Rarely' | 'Sometimes' | 'Often' | 'Very Often' | '';
}

export type Likert7 = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 0; // 0 = unselected
export type Likert5 = 1 | 2 | 3 | 4 | 5 | 0; // 0 = unselected

export interface PersonalityAssessment {
  // 10 items (TIPI)
  tipi1: Likert7;  // Extraverted, enthusiastic.
  tipi2: Likert7;  // Critical, quarrelsome.
  tipi3: Likert7;  // Dependable, self-disciplined.
  tipi4: Likert7;  // Anxious, easily upset.
  tipi5: Likert7;  // Open to new experiences, complex.
  tipi6: Likert7;  // Reserved, quiet.
  tipi7: Likert7;  // Sympathetic, warm.
  tipi8: Likert7;  // Disorganized, careless.
  tipi9: Likert7;  // Calm, emotionally stable.
  tipi10: Likert7; // Conventional, uncreative.
}

export interface CulturePart {
  A: number;
  B: number;
  C: number;
  D: number;
}

export interface InstitutionalCulture {
  part1: CulturePart; // Dominant Characteristics
  part2: CulturePart; // Organizational Leadership
  part3: CulturePart; // Management of Employees
  part4: CulturePart; // Organization Glue
  part5: CulturePart; // Strategic Emphasis
  part6: CulturePart; // Criteria of Success
}

export interface TechnologicalFactors {
  // D1. Performance Expectancy (PE)
  pe1: Likert5;
  pe2: Likert5;
  pe3: Likert5;
  pe4: Likert5;
  // D2. Effort Expectancy (EE)
  ee1: Likert5;
  ee2: Likert5;
  ee3: Likert5;
  ee4: Likert5;
  // D3. Social Influence (SI)
  si1: Likert5;
  si2: Likert5;
  // D4. Facilitating Conditions (FC)
  fc1: Likert5;
  fc2: Likert5;
  fc3: Likert5;
}

export interface BehavioralIntention {
  bi1: Likert5;
  bi2: Likert5;
}

export interface TrustInAI {
  // F1. Competence (CMPTN)
  cmptn1: Likert5;
  cmptn2: Likert5;
  cmptn3: Likert5;
  cmptn4: Likert5;
  // F2. Benevolence (BNVLN)
  bnvln1: Likert5;
  bnvln2: Likert5;
  bnvln3: Likert5;
  // F3. Integrity (INTGRT)
  intgrt1: Likert5;
  intgrt2: Likert5;
  intgrt3: Likert5;
  // F4. Behavioral Intentions toward AI (INTENT)
  intent1: Likert5;
  intent2: Likert5;
  intent3: Likert5;
}

export interface SurveyResponse {
  id: string;
  submittedAt: string;
  consentGiven: boolean;
  demographics: Demographics;
  personality: PersonalityAssessment;
  culture: InstitutionalCulture;
  technology: TechnologicalFactors;
  behavioralIntention: BehavioralIntention;
  trustInAi: TrustInAI;
  calculatedMetrics?: {
    tipiScores: {
      extraversion: number;
      agreeableness: number;
      conscientiousness: number;
      emotionalStability: number;
      openness: number;
    };
    cultureScores: {
      clan: number;       // Average of A
      adhocracy: number;  // Average of B
      market: number;     // Average of C
      hierarchy: number;  // Average of D
    };
    techScores: {
      performanceExpectancy: number;
      effortExpectancy: number;
      socialInfluence: number;
      facilitatingConditions: number;
    };
    behavioralIntentionScore: number;
    trustScores: {
      competence: number;
      benevolence: number;
      integrity: number;
      intent: number;
      overallTrust: number;
    };
  };
}
