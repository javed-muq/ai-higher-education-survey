import React, { useState } from 'react';
import { TrustInAI, Likert5 } from '../types/survey';
import { TRUST_SECTIONS, LIKERT_5_OPTIONS } from '../data/surveyQuestions';
import { Shield, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

interface TrustSectionProps {
  data: TrustInAI;
  onChange: (updated: Partial<TrustInAI>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const TrustSection: React.FC<TrustSectionProps> = ({
  data,
  onChange,
  onNext,
  onPrev
}) => {
  const [showErrors, setShowErrors] = useState(false);

  const trustKeys: (keyof TrustInAI)[] = [
    'cmptn1', 'cmptn2', 'cmptn3', 'cmptn4',
    'bnvln1', 'bnvln2', 'bnvln3',
    'intgrt1', 'intgrt2', 'intgrt3',
    'intent1', 'intent2', 'intent3'
  ];

  const answeredCount = trustKeys.filter(k => (data[k] as number) > 0).length;
  const isComplete = answeredCount === trustKeys.length;

  const handleNext = () => {
    if (!isComplete) {
      setShowErrors(true);
      return;
    }
    onNext();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center font-bold">
              F
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Section F
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Trust in AI Technologies
              </h2>
            </div>
          </div>
          
          <div className="text-right">
            <span className="text-xs text-slate-500 block">Section Progress</span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              isComplete ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
            }`}>
              {answeredCount} of {trustKeys.length} completed
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1">
          <p className="font-semibold text-slate-900">
            Definition of Trust in AI:
          </p>
          <p className="text-slate-600 italic">
            Trust refers to your confidence in the ability, good intentions and reliability of AI technologies.
          </p>
        </div>

        {/* 5-point scale Legend */}
        <div className="grid grid-cols-5 gap-1 pt-2 border-t border-slate-100 text-center text-xs text-slate-500">
          {LIKERT_5_OPTIONS.map(opt => (
            <div key={opt.value} className="p-1.5 rounded-md bg-slate-50 border border-slate-100">
              <span className="font-bold text-slate-800 block text-xs">{opt.value}</span>
              <span className="text-[11px] leading-tight block text-slate-600">{opt.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subsections F1 to F4 */}
      <div className="space-y-6">
        {TRUST_SECTIONS.map((subSec) => (
          <div key={subSec.code} className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                  {subSec.code}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {subSec.title}
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-1 italic">
                {subSec.subtitle}
              </p>
            </div>

            <div className="space-y-4 divide-y divide-slate-100">
              {subSec.items.map((item) => {
                const currentVal = data[item.id as keyof TrustInAI] as number;
                const isAnswered = currentVal > 0;
                const hasError = showErrors && !isAnswered;

                return (
                  <div 
                    key={item.id}
                    className={`pt-3 first:pt-0 space-y-3 p-3 rounded-xl transition-all ${
                      hasError ? 'bg-rose-50/50 border border-rose-200' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-bold font-mono text-blue-800 bg-blue-50 px-1.5 py-0.5 rounded shrink-0">
                          {item.code}
                        </span>
                        <p className="text-sm font-medium text-slate-800">
                          {item.statement}
                        </p>
                      </div>
                      {isAnswered && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      )}
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                      {LIKERT_5_OPTIONS.map((opt) => {
                        const isSelected = currentVal === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => onChange({ [item.id]: opt.value as Likert5 })}
                            className={`py-2 px-1 rounded-lg border text-xs font-medium transition-all text-center flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                              isSelected
                                ? 'bg-blue-900 text-white border-blue-900 shadow-xs font-bold'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-300'
                            }`}
                          >
                            <span className="text-xs">{opt.value}</span>
                            <span className="text-[10px] hidden sm:block truncate max-w-full opacity-85">
                              {opt.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {showErrors && !isComplete && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
          Please answer all statements across Competence, Benevolence, Integrity, and Behavioral Intentions to proceed to final review.
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Section D & E (Tech Factors)</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-medium transition-all shadow-sm flex items-center gap-2 hover:shadow-md cursor-pointer"
        >
          <span>Review & Submit Questionnaire</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
