import React, { useState } from 'react';
import { 
  ShieldCheck, 
  BookOpen, 
  School, 
  Lock, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  Award
} from 'lucide-react';
import uogCampusImg from '../assets/images/uog_campus_academic_1790246557514.jpg';

interface ConsentFormProps {
  onConsent: () => void;
}

export const ConsentForm: React.FC<ConsentFormProps> = ({ onConsent }) => {
  const [agreements, setAgreements] = useState({
    understood: false,
    eligible: false,
    voluntary: false,
    confidential: false,
    participate: false
  });

  const [declined, setDeclined] = useState(false);

  const allChecked = 
    agreements.understood && 
    agreements.eligible && 
    agreements.voluntary && 
    agreements.confidential && 
    agreements.participate;

  const handleToggle = (key: keyof typeof agreements) => {
    setAgreements(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAgreeAll = () => {
    setAgreements({
      understood: true,
      eligible: true,
      voluntary: true,
      confidential: true,
      participate: true
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Institutional Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white shadow-xl border border-slate-800">
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
          <img 
            src={uogCampusImg} 
            alt="University of Gujrat Campus" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative p-6 sm:p-10 z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
            <div className="flex items-center gap-3">
              <div className="h-14 sm:h-16 px-2.5 py-1.5 rounded-xl bg-white shadow-md flex items-center justify-center shrink-0">
                <img
                  src="/assets/aistudio/University_of_Gujrat__Gujrat_0660436c.png"
                  alt="University of Gujrat Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <h2 className="text-sm uppercase tracking-widest font-semibold text-amber-300">
                  University of Gujrat
                </h2>
                <p className="text-xs text-blue-200">
                  A World Class University · Knowledge | Innovation | Societal Impact
                </p>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <span className="text-xs font-serif italic text-blue-200">Shaping Tomorrow Together</span>
              <p className="text-xs text-amber-400 font-medium">Department of Statistics</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-800/60 border border-blue-600/40 text-xs font-semibold text-blue-200">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Academic Research Questionnaire</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
              AI Technology Use in Higher Education Institutions of Punjab, Pakistan
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              An Integrated Model of Personality, Institutional Culture, and Technological Factors: 
              The Mediating Role of Trust in Behavioral Intention to Use AI Technologies.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs border-t border-white/10 text-slate-300">
            <div>
              <span className="text-amber-300 font-semibold block">People</span>
              <span>Ideas for Change</span>
            </div>
            <div>
              <span className="text-amber-300 font-semibold block">Education</span>
              <span>Pathways for Progress</span>
            </div>
            <div>
              <span className="text-amber-300 font-semibold block">Technology</span>
              <span>Tools for Better Tomorrow</span>
            </div>
            <div>
              <span className="text-amber-300 font-semibold block">Impact</span>
              <span>Towards a Smarter Society</span>
            </div>
          </div>
        </div>
      </div>

      {/* Participant Information Booklet Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-xl font-bold text-slate-900">
            Participant Information and Consent Form
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Please read this information carefully before deciding whether to take part in this research study.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Introduction */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-blue-900 font-semibold text-sm">
              <BookOpen className="w-4 h-4 text-blue-700" />
              <h3>Introduction</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              You are invited to participate in a research study examining the factors that influence trust in Artificial Intelligence (AI) and the behavioral intention to use AI technologies in higher education institutions of Punjab, Pakistan. This study focuses on the role of personality, institutional culture, and technological factors, with trust in AI examined as a mediating factor.
            </p>
          </div>

          {/* Card 2: Purpose */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-blue-900 font-semibold text-sm">
              <School className="w-4 h-4 text-blue-700" />
              <h3>Purpose of the Study</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              The purpose of this study is to develop and examine an integrated model of AI technology use in higher education. It investigates how personality, institutional culture, and technological factors influence trust in AI, and how trust influences the behavioral intention to use AI technologies.
            </p>
          </div>

          {/* Card 3: Who Can Participate */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-blue-900 font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 text-blue-700" />
              <h3>Who Can Participate?</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Students, faculty members, and administrative staff of public and private higher education institutions in Punjab, Pakistan are invited to participate in this study.
            </p>
          </div>

          {/* Card 4: What Does Participation Involve */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-blue-900 font-semibold text-sm">
              <HelpCircle className="w-4 h-4 text-blue-700" />
              <h3>What Does Participation Involve?</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              You will be asked to complete a questionnaire containing statements about your personality, institutional culture, technological factors, trust in AI, and behavioral intention to use AI technologies. It will take approximately 10–15 minutes to complete.
            </p>
          </div>

          {/* Card 5: Voluntary Participation */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-blue-900 font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <h3>Voluntary Participation</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Your participation is completely voluntary. You may choose to participate or not, and you may stop at any time before submission. There will be no penalty or disadvantage for not participating.
            </p>
          </div>

          {/* Card 6: Confidentiality and Anonymity */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-blue-900 font-semibold text-sm">
              <Lock className="w-4 h-4 text-purple-600" />
              <h3>Confidentiality and Anonymity</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              No name or other direct personal identifiers are required. Your responses will not be disclosed to others. Data will be analyzed in aggregate form only and used solely for this research and related academic purposes. Findings will be reported in a way that does not identify individual participants.
            </p>
          </div>
        </div>

        {/* Data Use & Risks/Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="border border-slate-200 rounded-xl p-4 bg-blue-50/50 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900">
              Data Use
            </h4>
            <p className="text-xs text-slate-600">
              The information collected may be used for:
            </p>
            <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
              <li>Completion of an MPhil thesis</li>
              <li>Academic research and analysis</li>
              <li>Publication in peer-reviewed journals</li>
              <li>Presentation at academic conferences or seminars</li>
            </ul>
          </div>

          <div className="border border-slate-200 rounded-xl p-4 bg-amber-50/50 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
              Risks and Benefits
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              There are no anticipated risks beyond those associated with providing opinions about AI technologies and your educational or workplace environment. Your participation may contribute to a better understanding of trust and AI adoption in higher education and help develop knowledge for evidence-based AI adoption strategies.
            </p>
          </div>
        </div>

        {/* Consent Checkpoints */}
        <div className="border-t border-slate-200 pt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">
              Consent to Participate
            </h3>
            <button
              onClick={handleAgreeAll}
              type="button"
              className="text-xs font-medium text-blue-700 hover:text-blue-900 underline"
            >
              Select All Statements
            </button>
          </div>
          <p className="text-xs text-slate-500">
            By proceeding to the questionnaire, you confirm that:
          </p>

          <div className="space-y-2.5">
            {[
              { key: 'understood', text: 'You have read and understood the information provided.' },
              { key: 'eligible', text: 'You meet the eligibility requirements for participation.' },
              { key: 'voluntary', text: 'You understand that your participation is voluntary.' },
              { key: 'confidential', text: 'Your responses will be kept confidential and used for academic research purposes.' },
              { key: 'participate', text: 'You voluntarily agree to participate in this research study.' }
            ].map(item => (
              <label 
                key={item.key}
                className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50/80 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={agreements[item.key as keyof typeof agreements]}
                  onChange={() => handleToggle(item.key as keyof typeof agreements)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-800 focus:ring-blue-700 cursor-pointer"
                />
                <span className="text-xs sm:text-sm text-slate-700 select-none">
                  {item.text}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Final Agreement Confirmation Buttons */}
        <div className="border-t border-slate-200 pt-6 space-y-4">
          <div className="text-center font-medium text-slate-800 text-sm sm:text-base">
            Do you agree to participate in this research study?
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              disabled={!allChecked}
              onClick={onConsent}
              className={`w-full sm:w-auto px-6 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-sm ${
                allChecked
                  ? 'bg-blue-900 hover:bg-blue-800 text-white cursor-pointer hover:shadow-md'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>I agree to participate in this research study</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setDeclined(true)}
              className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium text-sm border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              I do not agree to participate
            </button>
          </div>

          {!allChecked && (
            <p className="text-xs text-center text-amber-700">
              Please check all five confirmation statements above to activate your consent agreement.
            </p>
          )}
        </div>
      </div>

      {/* Decline Modal */}
      {declined && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <div className="flex items-center gap-3 text-slate-900">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                <XCircle className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg">Participation Declined</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Thank you for considering our research study. As stated, participation is completely voluntary, and no information has been collected.
            </p>
            <p className="text-xs text-slate-500">
              If you change your mind, you may return at any time to participate.
            </p>
            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeclined(false)}
                className="px-4 py-2 text-xs font-medium text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
              >
                Return to Consent Form
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Institutional Footer Stamp */}
      <div className="text-center text-xs text-slate-500 space-y-1">
        <p className="font-serif italic text-sm text-slate-700">
          Department of Statistics, University of Gujrat
        </p>
        <p>Hafiz Hayat Campus, Gujrat · Data Today · Insights Tomorrow · Better Society Together</p>
      </div>
    </div>
  );
};
