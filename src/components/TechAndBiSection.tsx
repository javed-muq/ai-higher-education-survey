import React, { useState } from 'react';
import { TechnologicalFactors, BehavioralIntention, Likert5 } from '../types/survey';
import { TECH_SECTIONS, BEHAVIORAL_INTENTION_ITEMS, LIKERT_5_OPTIONS } from '../data/surveyQuestions';
import { Laptop, Compass, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

interface TechAndBiSectionProps {
  techData: TechnologicalFactors;
  biData: BehavioralIntention;
  onTechChange: (updated: Partial<TechnologicalFactors>) => void;
  onBiChange: (updated: Partial<BehavioralIntention>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const TechAndBiSection: React.FC<TechAndBiSectionProps> = ({
  techData,
  biData,
  onTechChange,
  onBiChange,
  onNext,
  onPrev
}) => {
  const [showErrors, setShowErrors] = useState(false);

  // Total items in D: 4 + 4 + 2 + 3 = 13 items
  // Total items in E: 2 items
  // Total: 15 items
  const techItems = [
    'pe1', 'pe2', 'pe3', 'pe4',
    'ee1', 'ee2', 'ee3', 'ee4',
    'si1', 'si2',
    'fc1', 'fc2', 'fc3'
  ] as const;

  const biItems = ['bi1', 'bi2'] as const;

  const answeredTechCount = techItems.filter(id => (techData[id] as number) > 0).length;
  const answeredBiCount = biItems.filter(id => (biData[id] as number) > 0).length;
  const totalAnswered = answeredTechCount + answeredBiCount;
  const totalCount = techItems.length + biItems.length;

  const isComplete = totalAnswered === totalCount;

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
              D&E
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Sections D & E
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Technological Factors & Behavioral Intention
              </h2>
            </div>
          </div>
          
          <div className="text-right">
            <span className="text-xs text-slate-500 block">Progress</span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              isComplete ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
            }`}>
              {totalAnswered} of {totalCount} completed
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-600">
          Please indicate your level of agreement with the following statements by selecting the appropriate option.
        </p>

        {/* 5-Point Scale Legend */}
        <div className="grid grid-cols-5 gap-1 pt-3 border-t border-slate-100 text-center text-xs text-slate-500">
          {LIKERT_5_OPTIONS.map(opt => (
            <div key={opt.value} className="p-1.5 rounded-md bg-slate-50 border border-slate-100">
              <span className="font-bold text-slate-800 block text-xs">{opt.value}</span>
              <span className="text-[11px] leading-tight block text-slate-600">{opt.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section D: Technological Factors */}
      <div className="space-y-6">
        {TECH_SECTIONS.map((subSec) => (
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
                const currentVal = techData[item.id as keyof TechnologicalFactors] as number;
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

                    {/* Likert 5 option buttons */}
                    <div className="grid grid-cols-5 gap-2">
                      {LIKERT_5_OPTIONS.map((opt) => {
                        const isSelected = currentVal === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => onTechChange({ [item.id]: opt.value as Likert5 })}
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

      {/* Section E: Behavioral Intention (BI) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-900">
              Section E
            </span>
            <h3 className="text-base font-bold text-slate-900">
              Behavioral Intention (BI)
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1 italic">
            This section examines your intention to use AI technologies in the future.
          </p>
        </div>

        <div className="space-y-4 divide-y divide-slate-100">
          {BEHAVIORAL_INTENTION_ITEMS.map((item) => {
            const currentVal = biData[item.id as keyof BehavioralIntention] as number;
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
                    <span className="text-xs font-bold font-mono text-indigo-800 bg-indigo-50 px-1.5 py-0.5 rounded shrink-0">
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
                        onClick={() => onBiChange({ [item.id]: opt.value as Likert5 })}
                        className={`py-2 px-1 rounded-lg border text-xs font-medium transition-all text-center flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-900 text-white border-indigo-900 shadow-xs font-bold'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50 hover:border-indigo-300'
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

        {showErrors && !isComplete && (
          <p className="text-xs text-rose-600 font-medium pt-2">
            Please answer all items in Section D and Section E before continuing.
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
          <span>Section C (Culture)</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-medium transition-all shadow-sm flex items-center gap-2 hover:shadow-md cursor-pointer"
        >
          <span>Continue to Section F (Trust in AI)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
