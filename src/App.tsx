import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ConsentForm } from './components/ConsentForm';
import { DemographicsSection } from './components/DemographicsSection';
import { PersonalitySection } from './components/PersonalitySection';
import { CultureSection } from './components/CultureSection';
import { TechAndBiSection } from './components/TechAndBiSection';
import { TrustSection } from './components/TrustSection';
import { ReviewSection } from './components/ReviewSection';
import { SubmissionSuccess } from './components/SubmissionSuccess';
import { ResearcherDashboard } from './components/ResearcherDashboard';
import { 
  Demographics, 
  PersonalityAssessment, 
  InstitutionalCulture, 
  TechnologicalFactors, 
  BehavioralIntention, 
  TrustInAI,
  SurveyResponse
} from './types/survey';
import { calculateMetrics } from './utils/metrics';

const INITIAL_DEMOGRAPHICS: Demographics = {
  universityName: 'University of Gujrat (UOG)',
  gender: '',
  ageGroup: '',
  respondentGroup: '',
  institutionType: '',
  qualification: '',
  qualificationOther: '',
  yearsExperience: '',
  aiExperience: '',
  aiFrequency: ''
};

const INITIAL_PERSONALITY: PersonalityAssessment = {
  tipi1: 0, tipi2: 0, tipi3: 0, tipi4: 0, tipi5: 0,
  tipi6: 0, tipi7: 0, tipi8: 0, tipi9: 0, tipi10: 0
};

const INITIAL_CULTURE: InstitutionalCulture = {
  part1: { A: 25, B: 25, C: 25, D: 25 },
  part2: { A: 25, B: 25, C: 25, D: 25 },
  part3: { A: 25, B: 25, C: 25, D: 25 },
  part4: { A: 25, B: 25, C: 25, D: 25 },
  part5: { A: 25, B: 25, C: 25, D: 25 },
  part6: { A: 25, B: 25, C: 25, D: 25 }
};

const INITIAL_TECH: TechnologicalFactors = {
  pe1: 0, pe2: 0, pe3: 0, pe4: 0,
  ee1: 0, ee2: 0, ee3: 0, ee4: 0,
  si1: 0, si2: 0,
  fc1: 0, fc2: 0, fc3: 0
};

const INITIAL_BI: BehavioralIntention = {
  bi1: 0, bi2: 0
};

const INITIAL_TRUST: TrustInAI = {
  cmptn1: 0, cmptn2: 0, cmptn3: 0, cmptn4: 0,
  bnvln1: 0, bnvln2: 0, bnvln3: 0,
  intgrt1: 0, intgrt2: 0, intgrt3: 0,
  intent1: 0, intent2: 0, intent3: 0
};

const STORAGE_KEY = 'uog_ai_survey_draft_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<'survey' | 'researcher'>('survey');
  const [currentStep, setCurrentStep] = useState(0);
  const [researcherToken, setResearcherToken] = useState<string | null>(null);
  const [researcherUsername, setResearcherUsername] = useState<string | null>(null);

  // Survey data state
  const [demographics, setDemographics] = useState<Demographics>(INITIAL_DEMOGRAPHICS);
  const [personality, setPersonality] = useState<PersonalityAssessment>(INITIAL_PERSONALITY);
  const [culture, setCulture] = useState<InstitutionalCulture>(INITIAL_CULTURE);
  const [technology, setTechnology] = useState<TechnologicalFactors>(INITIAL_TECH);
  const [behavioralIntention, setBehavioralIntention] = useState<BehavioralIntention>(INITIAL_BI);
  const [trust, setTrust] = useState<TrustInAI>(INITIAL_TRUST);

  const [submittedResponse, setSubmittedResponse] = useState<SurveyResponse | null>(null);

  // Restore draft from localStorage on initial load
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.demographics) setDemographics(parsed.demographics);
        if (parsed.personality) setPersonality(parsed.personality);
        if (parsed.culture) setCulture(parsed.culture);
        if (parsed.technology) setTechnology(parsed.technology);
        if (parsed.behavioralIntention) setBehavioralIntention(parsed.behavioralIntention);
        if (parsed.trust) setTrust(parsed.trust);
        if (typeof parsed.currentStep === 'number' && parsed.currentStep < 7) {
          setCurrentStep(parsed.currentStep);
        }
      }
    } catch (e) {
      console.warn('Could not restore saved survey draft:', e);
    }
  }, []);

  // Save draft on change
  useEffect(() => {
    if (currentStep < 7) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            currentStep,
            demographics,
            personality,
            culture,
            technology,
            behavioralIntention,
            trust
          })
        );
      } catch (e) {
        console.warn('Could not save survey draft to localStorage:', e);
      }
    }
  }, [currentStep, demographics, personality, culture, technology, behavioralIntention, trust]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextStep = () => {
    setCurrentStep(prev => prev + 1);
    scrollToTop();
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
    scrollToTop();
  };

  const handleJumpToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
    scrollToTop();
  };

  const handleResetSurvey = () => {
    if (confirm('Are you sure you want to reset all answers and start over from the consent form?')) {
      localStorage.removeItem(STORAGE_KEY);
      setDemographics(INITIAL_DEMOGRAPHICS);
      setPersonality(INITIAL_PERSONALITY);
      setCulture(INITIAL_CULTURE);
      setTechnology(INITIAL_TECH);
      setBehavioralIntention(INITIAL_BI);
      setTrust(INITIAL_TRUST);
      setSubmittedResponse(null);
      setCurrentStep(0);
      scrollToTop();
    }
  };

  const handleSubmit = async () => {
    const metrics = calculateMetrics(personality, culture, technology, behavioralIntention, trust);
    const newResponse: SurveyResponse = {
      id: `UOG-AI-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      submittedAt: new Date().toISOString(),
      consentGiven: true,
      demographics,
      personality,
      culture,
      technology,
      behavioralIntention,
      trustInAi: trust,
      calculatedMetrics: metrics
    };

    const res = await fetch('/api/survey/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newResponse)
    });

    if (!res.ok) {
      throw new Error('Server returned error while saving response');
    }

    setSubmittedResponse(newResponse);
    localStorage.removeItem(STORAGE_KEY);
    setCurrentStep(7); // Show success screen
    scrollToTop();
  };

  const stepLabels = [
    'Consent',
    'Demographics',
    'Personality',
    'Culture',
    'Technology',
    'Trust',
    'Review'
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <Header
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          scrollToTop();
        }}
        currentStep={currentStep}
        totalSteps={7}
        onResetSurvey={handleResetSurvey}
        isResearcherAuthenticated={Boolean(researcherToken)}
      />

      {/* Progress Rail (when in survey mode and before success screen) */}
      {activeTab === 'survey' && currentStep > 0 && currentStep < 7 && (
        <div className="bg-white border-b border-slate-200 py-2.5 px-4 sticky top-16 z-30 shadow-2xs">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-2 overflow-x-auto text-xs py-1">
            {stepLabels.map((lbl, idx) => {
              const isDone = currentStep > idx;
              const isCurrent = currentStep === idx;

              return (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => {
                    if (isDone) handleJumpToStep(idx);
                  }}
                  disabled={!isDone && !isCurrent}
                  className={`flex items-center gap-1.5 whitespace-nowrap px-2 py-1 rounded-md font-medium transition-all ${
                    isCurrent
                      ? 'text-blue-900 bg-blue-50 font-bold'
                      : isDone
                      ? 'text-slate-600 hover:text-blue-800 hover:bg-slate-50 cursor-pointer'
                      : 'text-slate-400 cursor-not-allowed opacity-60'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                    isCurrent
                      ? 'bg-blue-900 text-white font-bold'
                      : isDone
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}>
                    {isDone ? '✓' : idx + 1}
                  </span>
                  <span>{lbl}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeTab === 'researcher' ? (
          <ResearcherDashboard
            authToken={researcherToken}
            researcherUsername={researcherUsername}
            onAuthSuccess={(token, username) => {
              setResearcherToken(token);
              setResearcherUsername(username);
            }}
            onLogout={() => {
              setResearcherToken(null);
              setResearcherUsername(null);
            }}
            onReturnToSurvey={() => setActiveTab('survey')}
          />
        ) : (
          <>
            {currentStep === 0 && (
              <ConsentForm onConsent={handleNextStep} />
            )}

            {currentStep === 1 && (
              <DemographicsSection
                data={demographics}
                onChange={(upd) => setDemographics(prev => ({ ...prev, ...upd }))}
                onNext={handleNextStep}
                onPrev={handlePrevStep}
              />
            )}

            {currentStep === 2 && (
              <PersonalitySection
                data={personality}
                onChange={(upd) => setPersonality(prev => ({ ...prev, ...upd }))}
                onNext={handleNextStep}
                onPrev={handlePrevStep}
              />
            )}

            {currentStep === 3 && (
              <CultureSection
                data={culture}
                onChange={(upd) => setCulture(prev => ({ ...prev, ...upd }))}
                onNext={handleNextStep}
                onPrev={handlePrevStep}
              />
            )}

            {currentStep === 4 && (
              <TechAndBiSection
                techData={technology}
                biData={behavioralIntention}
                onTechChange={(upd) => setTechnology(prev => ({ ...prev, ...upd }))}
                onBiChange={(upd) => setBehavioralIntention(prev => ({ ...prev, ...upd }))}
                onNext={handleNextStep}
                onPrev={handlePrevStep}
              />
            )}

            {currentStep === 5 && (
              <TrustSection
                data={trust}
                onChange={(upd) => setTrust(prev => ({ ...prev, ...upd }))}
                onNext={handleNextStep}
                onPrev={handlePrevStep}
              />
            )}

            {currentStep === 6 && (
              <ReviewSection
                demographics={demographics}
                personality={personality}
                culture={culture}
                technology={technology}
                behavioralIntention={behavioralIntention}
                trust={trust}
                onJumpToStep={handleJumpToStep}
                onSubmit={handleSubmit}
                onPrev={handlePrevStep}
              />
            )}

            {currentStep === 7 && submittedResponse && (
              <SubmissionSuccess
                response={submittedResponse}
                onNewSurvey={() => {
                  setDemographics(INITIAL_DEMOGRAPHICS);
                  setPersonality(INITIAL_PERSONALITY);
                  setCulture(INITIAL_CULTURE);
                  setTechnology(INITIAL_TECH);
                  setBehavioralIntention(INITIAL_BI);
                  setTrust(INITIAL_TRUST);
                  setSubmittedResponse(null);
                  setCurrentStep(0);
                  scrollToTop();
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Institutional Global Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <p className="font-semibold text-slate-800">
              Department of Statistics, University of Gujrat
            </p>
            <p className="text-slate-400 text-[11px] mt-0.5">
              Hafiz Hayat Campus, Gujrat, Punjab, Pakistan · Shaping Tomorrow Together
            </p>
          </div>
          <div className="text-slate-400 text-[11px]">
            Academic Research Questionnaire · An Integrated Model of Trust & AI Adoption
          </div>
        </div>
      </footer>
    </div>
  );
}
