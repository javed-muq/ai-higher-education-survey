import React, { useState } from 'react';
import { 
  Demographics, 
  PersonalityAssessment, 
  InstitutionalCulture, 
  TechnologicalFactors, 
  BehavioralIntention, 
  TrustInAI 
} from '../types/survey';
import { CULTURE_PARTS } from '../data/surveyQuestions';
import { 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  Send, 
  FileCheck, 
  Edit3,
  Loader2
} from 'lucide-react';

interface ReviewSectionProps {
  demographics: Demographics;
  personality: PersonalityAssessment;
  culture: InstitutionalCulture;
  technology: TechnologicalFactors;
  behavioralIntention: BehavioralIntention;
  trust: TrustInAI;
  onJumpToStep: (stepIndex: number) => void;
  onSubmit: () => Promise<void>;
  onPrev: () => void;
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({
  demographics,
  personality,
  culture,
  technology,
  behavioralIntention,
  trust,
  onJumpToStep,
  onSubmit,
  onPrev
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Check validity of each step
  const isDemographicsValid = 
    demographics.universityName.trim() !== '' &&
    demographics.gender !== '' &&
    demographics.ageGroup !== '' &&
    demographics.respondentGroup !== '' &&
    demographics.institutionType !== '' &&
    demographics.qualification !== '' &&
    demographics.yearsExperience !== '' &&
    demographics.aiExperience !== '' &&
    demographics.aiFrequency !== '';

  const personalityKeys = [
    'tipi1', 'tipi2', 'tipi3', 'tipi4', 'tipi5', 
    'tipi6', 'tipi7', 'tipi8', 'tipi9', 'tipi10'
  ] as const;
  const isPersonalityValid = personalityKeys.every(k => personality[k] > 0);

  const isCultureValid = CULTURE_PARTS.every(p => {
    const part = culture[p.key as keyof InstitutionalCulture];
    if (!part) return false;
    const sum = (Number(part.A) || 0) + (Number(part.B) || 0) + (Number(part.C) || 0) + (Number(part.D) || 0);
    return sum === 100;
  });

  const techKeys = [
    'pe1', 'pe2', 'pe3', 'pe4',
    'ee1', 'ee2', 'ee3', 'ee4',
    'si1', 'si2',
    'fc1', 'fc2', 'fc3'
  ] as const;
  const isTechValid = techKeys.every(k => technology[k] > 0);

  const biKeys = ['bi1', 'bi2'] as const;
  const isBiValid = biKeys.every(k => behavioralIntention[k] > 0);

  const trustKeys = [
    'cmptn1', 'cmptn2', 'cmptn3', 'cmptn4',
    'bnvln1', 'bnvln2', 'bnvln3',
    'intgrt1', 'intgrt2', 'intgrt3',
    'intent1', 'intent2', 'intent3'
  ] as const;
  const isTrustValid = trustKeys.every(k => trust[k] > 0);

  const allSectionsValid = 
    isDemographicsValid && 
    isPersonalityValid && 
    isCultureValid && 
    isTechValid && 
    isBiValid && 
    isTrustValid;

  const handleSubmit = async () => {
    if (!allSectionsValid) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit();
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit questionnaire. Please try again.');
      setSubmitting(false);
    }
  };

  const sections = [
    {
      title: 'Section A: Demographic Information',
      subtitle: `${demographics.universityName || 'Unspecified institution'} · ${demographics.respondentGroup || 'Unspecified'}`,
      isValid: isDemographicsValid,
      stepIndex: 1
    },
    {
      title: 'Section B: Personality Assessment (TIPI)',
      subtitle: `${personalityKeys.filter(k => personality[k] > 0).length} of 10 statements answered`,
      isValid: isPersonalityValid,
      stepIndex: 2
    },
    {
      title: 'Section C: Institutional Culture (OCAI)',
      subtitle: '6 parts (100 constant points allocation per part)',
      isValid: isCultureValid,
      stepIndex: 3
    },
    {
      title: 'Sections D & E: Technological Factors & Intention',
      subtitle: 'Performance, Effort Expectancy, Social Influence, Facilitating Conditions, Behavioral Intention',
      isValid: isTechValid && isBiValid,
      stepIndex: 4
    },
    {
      title: 'Section F: Trust in AI Technologies',
      subtitle: 'Competence, Benevolence, Integrity, and Future Behavioral Intentions toward AI',
      isValid: isTrustValid,
      stepIndex: 5
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold">
            <FileCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Final Step
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Review Your Questionnaire Responses
            </h2>
          </div>
        </div>
        <p className="text-sm text-slate-600">
          Please review the summary below before submitting. You can click on any section to revise your answers if needed.
        </p>
      </div>

      {/* Checklist */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <h3 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">
          Questionnaire Verification Status
        </h3>

        <div className="space-y-3">
          {sections.map((sec) => (
            <div
              key={sec.stepIndex}
              className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                sec.isValid 
                  ? 'bg-slate-50/60 border-slate-200' 
                  : 'bg-rose-50/80 border-rose-200'
              }`}
            >
              <div className="flex items-start gap-3">
                {sec.isValid ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    {sec.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {sec.subtitle}
                  </p>
                  {!sec.isValid && (
                    <span className="text-xs text-rose-700 font-medium block mt-1">
                      Incomplete fields or balance required
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onJumpToStep(sec.stepIndex)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 hover:bg-white text-slate-700 flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                <span>Review / Edit</span>
              </button>
            </div>
          ))}
        </div>

        {submitError && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 mt-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}
      </div>

      {/* Submission Card */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white space-y-4 shadow-lg">
        <div className="space-y-2">
          <h3 className="text-lg font-bold">Ready to Submit?</h3>
          <p className="text-xs sm:text-sm text-blue-200 leading-relaxed">
            By clicking "Submit Research Questionnaire", your anonymous responses will be recorded securely for this academic study at the University of Gujrat. No personal identifiers are saved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/15">
          <button
            type="button"
            onClick={onPrev}
            disabled={submitting}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Section F</span>
          </button>

          <button
            type="button"
            disabled={!allSectionsValid || submitting}
            onClick={handleSubmit}
            className={`w-full sm:w-auto px-8 py-3 rounded-xl font-semibold text-sm transition-all shadow-md flex items-center justify-center gap-2.5 cursor-pointer ${
              allSectionsValid && !submitting
                ? 'bg-amber-400 hover:bg-amber-300 text-blue-950 hover:shadow-lg'
                : 'bg-slate-700 text-slate-400 cursor-not-allowed'
            }`}
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Recording Responses...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Research Questionnaire</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
