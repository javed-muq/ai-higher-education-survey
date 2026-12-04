import React, { useState } from 'react';
import { InstitutionalCulture, CulturePart } from '../types/survey';
import { CULTURE_PARTS } from '../data/surveyQuestions';
import { 
  Building, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  ArrowLeft, 
  Sliders, 
  Sparkles,
  HelpCircle 
} from 'lucide-react';

interface CultureSectionProps {
  data: InstitutionalCulture;
  onChange: (updated: Partial<InstitutionalCulture>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const CultureSection: React.FC<CultureSectionProps> = ({
  data,
  onChange,
  onNext,
  onPrev
}) => {
  const [activePartIndex, setActivePartIndex] = useState(0);
  const [showErrors, setShowErrors] = useState(false);

  // Check sum for each part
  const getPartSum = (partKey: string): number => {
    const part = data[partKey as keyof InstitutionalCulture] as CulturePart;
    if (!part) return 0;
    return (Number(part.A) || 0) + (Number(part.B) || 0) + (Number(part.C) || 0) + (Number(part.D) || 0);
  };

  const isPartValid = (partKey: string) => getPartSum(partKey) === 100;

  const allPartsValid = CULTURE_PARTS.every(p => isPartValid(p.key));

  const handleValueChange = (partKey: string, option: 'A' | 'B' | 'C' | 'D', value: number) => {
    const clampedVal = Math.max(0, Math.min(100, Math.round(value)));
    const currentPart = data[partKey as keyof InstitutionalCulture] || { A: 0, B: 0, C: 0, D: 0 };
    onChange({
      [partKey]: {
        ...currentPart,
        [option]: clampedVal
      }
    });
  };

  const handleEvenDistribution = (partKey: string) => {
    onChange({
      [partKey]: { A: 25, B: 25, C: 25, D: 25 }
    });
  };

  const handleAutoBalance = (partKey: string) => {
    const current = data[partKey as keyof InstitutionalCulture] || { A: 0, B: 0, C: 0, D: 0 };
    const sum = getPartSum(partKey);
    const diff = 100 - sum;
    if (diff === 0) return;

    // Adjust option D or whichever is most pliable
    const newD = Math.max(0, Math.min(100, current.D + diff));
    onChange({
      [partKey]: {
        ...current,
        D: newD
      }
    });
  };

  const currentPartConfig = CULTURE_PARTS[activePartIndex];
  const currentPartKey = currentPartConfig.key;
  const currentPartValues = data[currentPartKey as keyof InstitutionalCulture] || { A: 0, B: 0, C: 0, D: 0 };
  const currentSum = getPartSum(currentPartKey);
  const currentDiff = 100 - currentSum;

  const handleNext = () => {
    if (!allPartsValid) {
      setShowErrors(true);
      // find first invalid part
      const firstInvalidIndex = CULTURE_PARTS.findIndex(p => !isPartValid(p.key));
      if (firstInvalidIndex !== -1) {
        setActivePartIndex(firstInvalidIndex);
      }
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
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-900 flex items-center justify-center font-bold">
              C
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                Section C
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Institutional Culture Assessment (OCAI)
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500">Completed Parts:</span>
            <span className="font-semibold text-slate-900">
              {CULTURE_PARTS.filter(p => isPartValid(p.key)).length} / 6
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs sm:text-sm space-y-1">
          <div className="font-semibold flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-amber-700" />
            <span>Important Constant-Sum Instructions:</span>
          </div>
          <p className="leading-relaxed">
            For each of the 6 parts, please <strong>distribute 100 points</strong> among the four statements (A, B, C, and D) according to how similar each statement is to your institution. 
            <strong> The total points for each part must equal exactly 100.</strong>
          </p>
        </div>

        {/* Part Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-2 border-t border-slate-100">
          {CULTURE_PARTS.map((part, idx) => {
            const valid = isPartValid(part.key);
            const isCurrent = activePartIndex === idx;

            return (
              <button
                key={part.key}
                type="button"
                onClick={() => setActivePartIndex(idx)}
                className={`p-2.5 rounded-xl border text-xs font-medium text-left transition-all relative flex flex-col justify-between h-18 ${
                  isCurrent
                    ? 'bg-teal-900 text-white border-teal-900 shadow-xs'
                    : valid
                    ? 'bg-emerald-50/60 text-emerald-900 border-emerald-200 hover:bg-emerald-50'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold">Part {idx + 1}</span>
                  {valid ? (
                    <CheckCircle2 className={`w-3.5 h-3.5 ${isCurrent ? 'text-teal-200' : 'text-emerald-600'}`} />
                  ) : (
                    <span className={`text-[10px] ${isCurrent ? 'text-teal-200' : 'text-slate-400'}`}>
                      {getPartSum(part.key)}/100
                    </span>
                  )}
                </div>
                <span className={`text-[11px] truncate w-full ${isCurrent ? 'text-teal-100' : 'text-slate-500'}`}>
                  {part.title.split(':')[1]?.trim() || part.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Part Questionnaire */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-start justify-between flex-wrap gap-4 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Part {activePartIndex + 1} of 6
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              {currentPartConfig.title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {currentPartConfig.description}
            </p>
          </div>

          {/* Point Tracker Badge */}
          <div className="flex items-center gap-3">
            <div className={`px-4 py-2 rounded-xl text-center border font-mono ${
              currentSum === 100
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold'
                : currentSum > 100
                ? 'bg-rose-50 border-rose-300 text-rose-800 font-bold'
                : 'bg-amber-50 border-amber-300 text-amber-800 font-bold'
            }`}>
              <div className="text-xs font-sans font-semibold">Total Allocated</div>
              <div className="text-lg">
                {currentSum} / 100
              </div>
              <div className="text-[11px] font-sans font-normal">
                {currentSum === 100 
                  ? '✓ Balanced' 
                  : currentDiff > 0 
                  ? `${currentDiff} points remaining` 
                  : `${Math.abs(currentDiff)} points excess`}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Balance Tools */}
        <div className="flex flex-wrap items-center justify-end gap-2 text-xs">
          <button
            type="button"
            onClick={() => handleEvenDistribution(currentPartKey)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
          >
            <Sliders className="w-3.5 h-3.5 text-slate-500" />
            <span>Distribute Evenly (25 each)</span>
          </button>

          {currentDiff !== 0 && (
            <button
              type="button"
              onClick={() => handleAutoBalance(currentPartKey)}
              className="px-3 py-1.5 rounded-lg border border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Auto-Balance Remainder</span>
            </button>
          )}
        </div>

        {/* 4 Statements (A, B, C, D) */}
        <div className="space-y-6">
          {(['A', 'B', 'C', 'D'] as const).map((opt) => {
            const statement = currentPartConfig.options[opt];
            const val = currentPartValues[opt] || 0;
            const optionLabels: Record<string, string> = {
              A: 'Clan Culture (Collaborative / Family-like)',
              B: 'Adhocracy Culture (Dynamic / Innovative)',
              C: 'Market Culture (Results / Competitive)',
              D: 'Hierarchy Culture (Structured / Controlled)'
            };

            return (
              <div 
                key={opt}
                className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="w-7 h-7 rounded-lg bg-teal-900 text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {opt}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-slate-800 leading-snug">
                        {statement}
                      </p>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {optionLabels[opt]}
                      </span>
                    </div>
                  </div>

                  {/* Direct Number Input */}
                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={val}
                      onChange={(e) => handleValueChange(currentPartKey, opt, parseInt(e.target.value, 10) || 0)}
                      className="w-20 p-2 text-center text-sm font-bold font-mono bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-700 outline-hidden"
                    />
                    <span className="text-xs text-slate-500 font-medium">pts</span>
                  </div>
                </div>

                {/* Range Slider for effortless intuitive distribution */}
                <div className="pt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={val}
                    onChange={(e) => handleValueChange(currentPartKey, opt, parseInt(e.target.value, 10))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-700"
                  />
                  <span className="text-xs font-mono text-slate-500 w-8 text-right">
                    {val}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Part Sub-Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            disabled={activePartIndex === 0}
            onClick={() => setActivePartIndex(prev => Math.max(0, prev - 1))}
            className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 transition-colors"
          >
            ← Previous Part
          </button>

          {activePartIndex < CULTURE_PARTS.length - 1 ? (
            <button
              type="button"
              onClick={() => setActivePartIndex(prev => Math.min(CULTURE_PARTS.length - 1, prev + 1))}
              className="px-4 py-2 text-xs font-medium rounded-lg bg-teal-800 text-white hover:bg-teal-900 transition-colors"
            >
              Next Part ({activePartIndex + 2} of 6) →
            </button>
          ) : (
            <span className="text-xs font-medium text-emerald-700">
              Part 6 is the final institutional culture part
            </span>
          )}
        </div>

        {showErrors && !allPartsValid && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              All 6 parts must have their points sum to exactly 100 before you can continue.
            </span>
          </div>
        )}
      </div>

      {/* Main Section Navigation */}
      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Section B (Personality)</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-medium transition-all shadow-sm flex items-center gap-2 hover:shadow-md cursor-pointer"
        >
          <span>Continue to Section D & E (Technology & Intention)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
