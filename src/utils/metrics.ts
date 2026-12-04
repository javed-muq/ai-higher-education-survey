import {
  SurveyResponse,
  PersonalityAssessment,
  InstitutionalCulture,
  TechnologicalFactors,
  BehavioralIntention,
  TrustInAI
} from '../types/survey';

export function calculateMetrics(
  personality: PersonalityAssessment,
  culture: InstitutionalCulture,
  tech: TechnologicalFactors,
  bi: BehavioralIntention,
  trust: TrustInAI
) {
  // TIPI scoring: Items 2, 4, 6, 8, 10 are reverse scored
  // R = 8 - score
  const tip1 = personality.tipi1 || 4;
  const tip2 = personality.tipi2 || 4;
  const tip3 = personality.tipi3 || 4;
  const tip4 = personality.tipi4 || 4;
  const tip5 = personality.tipi5 || 4;
  const tip6 = personality.tipi6 || 4;
  const tip7 = personality.tipi7 || 4;
  const tip8 = personality.tipi8 || 4;
  const tip9 = personality.tipi9 || 4;
  const tip10 = personality.tipi10 || 4;

  const extraversion = Number(((tip1 + (8 - tip6)) / 2).toFixed(2));
  const agreeableness = Number((((8 - tip2) + tip7) / 2).toFixed(2));
  const conscientiousness = Number(((tip3 + (8 - tip8)) / 2).toFixed(2));
  const emotionalStability = Number((((8 - tip4) + tip9) / 2).toFixed(2));
  const openness = Number(((tip5 + (8 - tip10)) / 2).toFixed(2));

  // OCAI Culture: Average points for A, B, C, D across 6 parts
  const parts = [culture.part1, culture.part2, culture.part3, culture.part4, culture.part5, culture.part6];
  const clan = Number((parts.reduce((acc, p) => acc + (p?.A || 0), 0) / 6).toFixed(2));
  const adhocracy = Number((parts.reduce((acc, p) => acc + (p?.B || 0), 0) / 6).toFixed(2));
  const market = Number((parts.reduce((acc, p) => acc + (p?.C || 0), 0) / 6).toFixed(2));
  const hierarchy = Number((parts.reduce((acc, p) => acc + (p?.D || 0), 0) / 6).toFixed(2));

  // Tech Factors
  const pe = Number(((tech.pe1 + tech.pe2 + tech.pe3 + tech.pe4) / 4).toFixed(2));
  const ee = Number(((tech.ee1 + tech.ee2 + tech.ee3 + tech.ee4) / 4).toFixed(2));
  const si = Number(((tech.si1 + tech.si2) / 2).toFixed(2));
  const fc = Number(((tech.fc1 + tech.fc2 + tech.fc3) / 3).toFixed(2));

  // Behavioral Intention
  const biScore = Number(((bi.bi1 + bi.bi2) / 2).toFixed(2));

  // Trust in AI
  const comp = Number(((trust.cmptn1 + trust.cmptn2 + trust.cmptn3 + trust.cmptn4) / 4).toFixed(2));
  const benev = Number(((trust.bnvln1 + trust.bnvln2 + trust.bnvln3) / 3).toFixed(2));
  const integ = Number(((trust.intgrt1 + trust.intgrt2 + trust.intgrt3) / 3).toFixed(2));
  const intent = Number(((trust.intent1 + trust.intent2 + trust.intent3) / 3).toFixed(2));
  const overallTrust = Number(((comp + benev + integ) / 3).toFixed(2));

  return {
    tipiScores: {
      extraversion,
      agreeableness,
      conscientiousness,
      emotionalStability,
      openness
    },
    cultureScores: {
      clan,
      adhocracy,
      market,
      hierarchy
    },
    techScores: {
      performanceExpectancy: pe,
      effortExpectancy: ee,
      socialInfluence: si,
      facilitatingConditions: fc
    },
    behavioralIntentionScore: biScore,
    trustScores: {
      competence: comp,
      benevolence: benev,
      integrity: integ,
      intent,
      overallTrust
    }
  };
}

export function exportToCSV(responses: SurveyResponse[]): string {
  const headers = [
    'Response_ID',
    'Submitted_At',
    'University_Name',
    'Gender',
    'Age_Group',
    'Respondent_Group',
    'Institution_Type',
    'Qualification',
    'Qualification_Other',
    'Years_Experience',
    'AI_Experience',
    'AI_Frequency',
    // TIPI 10 items
    'TIPI1', 'TIPI2', 'TIPI3', 'TIPI4', 'TIPI5', 'TIPI6', 'TIPI7', 'TIPI8', 'TIPI9', 'TIPI10',
    // TIPI Computed constructs
    'TIPI_Extraversion', 'TIPI_Agreeableness', 'TIPI_Conscientiousness', 'TIPI_EmotionalStability', 'TIPI_Openness',
    // Culture 6 parts x 4 options
    'OCAI_P1_A', 'OCAI_P1_B', 'OCAI_P1_C', 'OCAI_P1_D',
    'OCAI_P2_A', 'OCAI_P2_B', 'OCAI_P2_C', 'OCAI_P2_D',
    'OCAI_P3_A', 'OCAI_P3_B', 'OCAI_P3_C', 'OCAI_P3_D',
    'OCAI_P4_A', 'OCAI_P4_B', 'OCAI_P4_C', 'OCAI_P4_D',
    'OCAI_P5_A', 'OCAI_P5_B', 'OCAI_P5_C', 'OCAI_P5_D',
    'OCAI_P6_A', 'OCAI_P6_B', 'OCAI_P6_C', 'OCAI_P6_D',
    // Culture Computed Dimensions
    'OCAI_Clan_Avg', 'OCAI_Adhocracy_Avg', 'OCAI_Market_Avg', 'OCAI_Hierarchy_Avg',
    // Tech PE
    'PE1', 'PE2', 'PE3', 'PE4', 'PE_Mean',
    // Tech EE
    'EE1', 'EE2', 'EE3', 'EE4', 'EE_Mean',
    // Tech SI
    'SI1', 'SI2', 'SI_Mean',
    // Tech FC
    'FC1', 'FC2', 'FC3', 'FC_Mean',
    // BI
    'BI1', 'BI2', 'BI_Mean',
    // Trust Competence
    'CMPTN1', 'CMPTN2', 'CMPTN3', 'CMPTN4', 'CMPTN_Mean',
    // Trust Benevolence
    'BNVLN1', 'BNVLN2', 'BNVLN3', 'BNVLN_Mean',
    // Trust Integrity
    'INTGRT1', 'INTGRT2', 'INTGRT3', 'INTGRT_Mean',
    // Trust Overall
    'TRUST_Overall',
    // Future Intent
    'INTENT1', 'INTENT2', 'INTENT3', 'INTENT_Mean'
  ];

  const rows = responses.map(r => {
    const d = r.demographics;
    const p = r.personality;
    const c = r.culture;
    const t = r.technology;
    const bi = r.behavioralIntention;
    const tr = r.trustInAi;
    const m = r.calculatedMetrics || calculateMetrics(p, c, t, bi, tr);

    const escapeCsv = (val: any) => {
      const str = String(val ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    return [
      r.id,
      r.submittedAt,
      escapeCsv(d.universityName),
      escapeCsv(d.gender),
      escapeCsv(d.ageGroup),
      escapeCsv(d.respondentGroup),
      escapeCsv(d.institutionType),
      escapeCsv(d.qualification),
      escapeCsv(d.qualificationOther || ''),
      escapeCsv(d.yearsExperience),
      escapeCsv(d.aiExperience),
      escapeCsv(d.aiFrequency),
      // TIPI
      p.tipi1, p.tipi2, p.tipi3, p.tipi4, p.tipi5, p.tipi6, p.tipi7, p.tipi8, p.tipi9, p.tipi10,
      m.tipiScores.extraversion, m.tipiScores.agreeableness, m.tipiScores.conscientiousness, m.tipiScores.emotionalStability, m.tipiScores.openness,
      // OCAI
      c.part1.A, c.part1.B, c.part1.C, c.part1.D,
      c.part2.A, c.part2.B, c.part2.C, c.part2.D,
      c.part3.A, c.part3.B, c.part3.C, c.part3.D,
      c.part4.A, c.part4.B, c.part4.C, c.part4.D,
      c.part5.A, c.part5.B, c.part5.C, c.part5.D,
      c.part6.A, c.part6.B, c.part6.C, c.part6.D,
      m.cultureScores.clan, m.cultureScores.adhocracy, m.cultureScores.market, m.cultureScores.hierarchy,
      // Tech PE
      t.pe1, t.pe2, t.pe3, t.pe4, m.techScores.performanceExpectancy,
      // Tech EE
      t.ee1, t.ee2, t.ee3, t.ee4, m.techScores.effortExpectancy,
      // Tech SI
      t.si1, t.si2, m.techScores.socialInfluence,
      // Tech FC
      t.fc1, t.fc2, t.fc3, m.techScores.facilitatingConditions,
      // BI
      bi.bi1, bi.bi2, m.behavioralIntentionScore,
      // Trust Competence
      tr.cmptn1, tr.cmptn2, tr.cmptn3, tr.cmptn4, m.trustScores.competence,
      // Trust Benevolence
      tr.bnvln1, tr.bnvln2, tr.bnvln3, m.trustScores.benevolence,
      // Trust Integrity
      tr.intgrt1, tr.intgrt2, tr.intgrt3, m.trustScores.integrity,
      // Trust Overall
      m.trustScores.overallTrust,
      // INTENT
      tr.intent1, tr.intent2, tr.intent3, m.trustScores.intent
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}
