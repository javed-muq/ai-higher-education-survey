import React, { useState } from 'react';
import { PersonalityAssessment, Likert7 } from '../types/survey';
import { TIPI_ITEMS, LIKERT_7_OPTIONS } from '../data/surveyQuestions';
import { Brain, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface PersonalitySectionProps {
  data: PersonalityAssessment;
  onChange: (updated: Partial<PersonalityAssessment>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const PersonalitySection: React.FC<PersonalitySectionProps> = ({
  data,
  onChange,
  onNext,
  onPrev
}) => {
  const [showErrors, setShowErrors] = useState(false);

  const answeredCount = TIPI_ITEMS.filter(
    item => (data[item.id as keyof PersonalityAssessment] as number) > 0
  ).length;

  const isComplete = answeredCount === TIPI_ITEMS.length;

  const handleSelect = (itemId: string, value: number) => {
    onChange({ [itemId]: value as Likert7 });
  };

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
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center font-bold">
              B
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                Section B
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Personality Assessment
              </h2>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-500 block">Ten-Item Personality Inventory (TIPI)</span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              isComplete ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
            }`}>
              {answeredCount} of 10 answered
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Here are a number of personality traits that may or may not apply to you. Please indicate the extent to which you see yourself as each of the following (1 = Disagree strongly to 7 = Agree strongly).
        </p>

        {/* Legend strip */}
        <div className="grid grid-cols-7 gap-1 pt-3 border-t border-slate-100 text-center text-xs text-slate-500 hidden lg:grid">
          {LIKERT_7_OPTIONS.map(opt => (
            <div key={opt.value} className="p-1.5 rounded-md bg-slate-50 border border-slate-100">
              <span className="font-bold text-slate-800 block text-xs">{opt.value}</span>
              <span className="text-[11px] leading-tight block text-slate-600">{opt.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Questions List */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-8 shadow-xs space-y-6">
        <div className="font-serif italic text-sm text-slate-700 border-b border-slate-100 pb-3 flex items-center gap-2">
          <Brain className="w-4 h-4 text-purple-600" />
          <span>I see myself as:</span>
        </div>

        <div className="space-y-4 divide-y divide-slate-100">
          {TIPI_ITEMS.map((item, idx) => {
            const currentVal = data[item.id as keyof PersonalityAssessment] as number;
            const isAnswered = currentVal > 0;
            const hasError = showErrors && !isAnswered;

            return (
              <div 
                key={item.id} 
                className={`pt-4 first:pt-0 space-y-3 p-3 rounded-xl transition-all ${
                  hasError ? 'bg-rose-50/50 border border-rose-200' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-bold text-slate-400 font-mono w-5">
                      {idx + 1}.
                    </span>
                    <span className="text-sm font-medium text-slate-800">
                      {item.statement}
                    </span>
                  </div>
                  {isAnswered && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  )}
                </div>

                {/* 7-point scale buttons */}
                <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                  {LIKERT_7_OPTIONS.map(opt => {
                    const isSelected = currentVal === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelect(item.id, opt.value)}
                        title={opt.label}
                        className={`py-2 sm:py-2.5 px-1 rounded-lg border text-xs sm:text-sm font-semibold transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                          isSelected
                            ? 'bg-purple-900 text-white border-purple-900 shadow-xs'
                            : 'bg-slate-50/80 text-slate-700 border-slate-200 hover:bg-purple-50 hover:border-purple-300'
                        }`}
                      >
                        <span>{opt.value}</span>
                        <span className="text-[10px] hidden sm:block font-normal truncate max-w-full px-1 text-center opacity-85">
                          {opt.label.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {showErrors && !isComplete && (
          <p className="text-xs text-rose-600 font-medium pt-2">
            Please provide a response for all 10 statements above.
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Section A (Demographics)</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-medium transition-all shadow-sm flex items-center gap-2 hover:shadow-md cursor-pointer"
        >
          <span>Continue to Section C (Institutional Culture)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
