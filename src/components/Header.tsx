import React from 'react';
import { BarChart3, GraduationCap, FileSpreadsheet, RotateCcw, Lock } from 'lucide-react';

interface HeaderProps {
  activeTab: 'survey' | 'researcher';
  onTabChange: (tab: 'survey' | 'researcher') => void;
  currentStep: number;
  totalSteps: number;
  onResetSurvey?: () => void;
  isResearcherAuthenticated?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  currentStep,
  totalSteps,
  onResetSurvey,
  isResearcherAuthenticated = false
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Zone 1: Official UOG Logo & Wordmark */}
        <div className="flex items-center gap-3">
          <div className="h-11 px-1.5 py-1 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
            <img
              src="/assets/aistudio/University_of_Gujrat__Gujrat_0660436c.png"
              alt="University of Gujrat Logo"
              className="h-full w-auto object-contain"
            />
          </div>
          <div>
            <span className="font-semibold text-slate-900 tracking-tight block text-sm sm:text-base leading-tight">
              University of Gujrat
            </span>
            <span className="text-xs text-slate-500 block leading-tight">
              Department of Statistics · Research Survey
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation Links / Survey Progress */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {activeTab === 'survey' ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Study Progress
              </span>
              <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full text-xs font-medium text-slate-700">
                <span>Stage {currentStep + 1} of {totalSteps}</span>
                <span aria-hidden="true" className="text-slate-300">|</span>
                <span className="text-blue-700 font-semibold">
                  {Math.round(((currentStep + 1) / totalSteps) * 100)}%
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Academic Data Analytics & Export Portal</span>
            </div>
          )}
        </nav>

        {/* Zone 3: Primary Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {activeTab === 'survey' && currentStep > 0 && onResetSurvey && (
            <button
              onClick={onResetSurvey}
              title="Reset questionnaire"
              className="text-xs text-slate-500 hover:text-slate-800 p-2 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Start Over</span>
            </button>
          )}

          <button
            onClick={() => onTabChange(activeTab === 'survey' ? 'researcher' : 'survey')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center gap-2 border whitespace-nowrap cursor-pointer ${
              activeTab === 'researcher'
                ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {activeTab === 'survey' ? (
              <>
                {isResearcherAuthenticated ? (
                  <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-blue-600" />
                )}
                <span>Researcher Portal</span>
              </>
            ) : (
              <>
                <GraduationCap className="w-3.5 h-3.5 text-slate-200" />
                <span>Return to Survey</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
