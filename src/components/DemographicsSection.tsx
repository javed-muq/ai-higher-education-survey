import React, { useState } from 'react';
import { Demographics } from '../types/survey';
import { POPULAR_UNIVERSITIES_PUNJAB } from '../data/surveyQuestions';
import { 
  Building2, 
  User, 
  Calendar, 
  Users, 
  GraduationCap, 
  Clock, 
  Cpu, 
  Activity, 
  ArrowRight, 
  ArrowLeft 
} from 'lucide-react';

interface DemographicsSectionProps {
  data: Demographics;
  onChange: (updated: Partial<Demographics>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const DemographicsSection: React.FC<DemographicsSectionProps> = ({
  data,
  onChange,
  onNext,
  onPrev
}) => {
  const [customUniversity, setCustomUniversity] = useState(
    POPULAR_UNIVERSITIES_PUNJAB.includes(data.universityName) ? '' : data.universityName
  );
  const [showErrors, setShowErrors] = useState(false);

  const isValid = 
    data.universityName.trim() !== '' &&
    data.gender !== '' &&
    data.ageGroup !== '' &&
    data.respondentGroup !== '' &&
    data.institutionType !== '' &&
    data.qualification !== '' &&
    (data.qualification !== 'Other' || (data.qualificationOther && data.qualificationOther.trim() !== '')) &&
    data.yearsExperience !== '' &&
    data.aiExperience !== '' &&
    data.aiFrequency !== '';

  const handleUniversitySelect = (val: string) => {
    if (val === 'Other Higher Education Institution') {
      onChange({ universityName: customUniversity || 'Other Higher Education Institution' });
    } else {
      onChange({ universityName: val });
    }
  };

  const handleCustomUniversityChange = (val: string) => {
    setCustomUniversity(val);
    onChange({ universityName: val });
  };

  const handleNext = () => {
    if (!isValid) {
      setShowErrors(true);
      return;
    }
    onNext();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Section Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center font-bold">
            A
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Section A
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Demographic Information
            </h2>
          </div>
        </div>
        <p className="text-sm text-slate-600">
          Please select the appropriate option or fill in the blank for each of the following questions.
        </p>
      </div>

      {/* Questions Form Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-8">
        {/* 1. Name of University */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">1</span>
            <Building2 className="w-4 h-4 text-blue-700" />
            <label htmlFor="university">Name of University/Institution:</label>
          </div>
          
          <select
            id="university"
            value={
              POPULAR_UNIVERSITIES_PUNJAB.includes(data.universityName)
                ? data.universityName
                : data.universityName ? 'Other Higher Education Institution' : ''
            }
            onChange={(e) => handleUniversitySelect(e.target.value)}
            className="w-full p-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-700 focus:border-blue-700 outline-hidden transition-all"
          >
            <option value="">-- Select University in Punjab, Pakistan --</option>
            {POPULAR_UNIVERSITIES_PUNJAB.map((uni) => (
              <option key={uni} value={uni}>{uni}</option>
            ))}
          </select>

          {(!POPULAR_UNIVERSITIES_PUNJAB.includes(data.universityName) || data.universityName === 'Other Higher Education Institution') && (
            <input
              type="text"
              placeholder="Enter your university or institution name..."
              value={customUniversity}
              onChange={(e) => handleCustomUniversityChange(e.target.value)}
              className="mt-2 w-full p-3 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-700 focus:border-blue-700 outline-hidden"
            />
          )}
          {showErrors && !data.universityName && (
            <p className="text-xs text-rose-600">University name is required.</p>
          )}
        </div>

        {/* 2. Gender & 3. Age Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
          {/* 2. Gender */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">2</span>
              <User className="w-4 h-4 text-blue-700" />
              <span>Gender:</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Male', 'Female', 'Prefer not to say'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onChange({ gender: g as any })}
                  className={`p-3 text-xs sm:text-sm font-medium rounded-xl border transition-all text-center ${
                    data.gender === g
                      ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            {showErrors && !data.gender && (
              <p className="text-xs text-rose-600">Please select gender.</p>
            )}
          </div>

          {/* 3. Age */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">3</span>
              <Calendar className="w-4 h-4 text-blue-700" />
              <span>Age:</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {['Below 20 years', '20–29 years', '30–39 years', '40–49 years', '50 years and above'].map((age) => (
                <button
                  key={age}
                  type="button"
                  onClick={() => onChange({ ageGroup: age as any })}
                  className={`p-2.5 text-xs font-medium rounded-xl border transition-all text-center ${
                    data.ageGroup === age
                      ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {age}
                </button>
              ))}
            </div>
            {showErrors && !data.ageGroup && (
              <p className="text-xs text-rose-600">Please select age group.</p>
            )}
          </div>
        </div>

        {/* 4. Respondent Group & 5. Type of Institution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
          {/* 4. Respondent Group */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">4</span>
              <Users className="w-4 h-4 text-blue-700" />
              <span>Respondent Group:</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Student', 'Faculty Member', 'Administrative Staff'].map((rg) => (
                <button
                  key={rg}
                  type="button"
                  onClick={() => onChange({ respondentGroup: rg as any })}
                  className={`p-3 text-xs font-medium rounded-xl border transition-all text-center ${
                    data.respondentGroup === rg
                      ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {rg}
                </button>
              ))}
            </div>
            {showErrors && !data.respondentGroup && (
              <p className="text-xs text-rose-600">Please select respondent group.</p>
            )}
          </div>

          {/* 5. Type of Institution */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">5</span>
              <Building2 className="w-4 h-4 text-blue-700" />
              <span>Type of Institution:</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Public', 'Private'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => onChange({ institutionType: type as any })}
                  className={`p-3 text-sm font-medium rounded-xl border transition-all text-center ${
                    data.institutionType === type
                      ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            {showErrors && !data.institutionType && (
              <p className="text-xs text-rose-600">Please select institution type.</p>
            )}
          </div>
        </div>

        {/* 6. Educational Qualification */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">6</span>
            <GraduationCap className="w-4 h-4 text-blue-700" />
            <span>Educational Qualification:</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {['Intermediate', "Bachelor's", "Master's", 'MPhil/MS', 'PhD', 'Other'].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onChange({ qualification: q as any })}
                className={`p-2.5 text-xs sm:text-sm font-medium rounded-xl border transition-all text-center ${
                  data.qualification === q
                    ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
          {data.qualification === 'Other' && (
            <input
              type="text"
              placeholder="Specify your educational qualification..."
              value={data.qualificationOther || ''}
              onChange={(e) => onChange({ qualificationOther: e.target.value })}
              className="mt-2 w-full p-3 text-sm bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-700 focus:border-blue-700 outline-hidden"
            />
          )}
          {showErrors && !data.qualification && (
            <p className="text-xs text-rose-600">Please select educational qualification.</p>
          )}
        </div>

        {/* 7. Years of Experience/Study at Current Institution */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">7</span>
            <Clock className="w-4 h-4 text-blue-700" />
            <span>Years of Experience/Study at Current Institution:</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {['Less than 1 year', '1–5 years', '6–10 years', '11–15 years', 'More than 15 years'].map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => onChange({ yearsExperience: yr as any })}
                className={`p-2.5 text-xs font-medium rounded-xl border transition-all text-center ${
                  data.yearsExperience === yr
                    ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>
          {showErrors && !data.yearsExperience && (
            <p className="text-xs text-rose-600">Please select experience/study years.</p>
          )}
        </div>

        {/* 8. Experience with AI Technologies */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">8</span>
            <Cpu className="w-4 h-4 text-blue-700" />
            <span>Experience with AI Technologies:</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {['No experience', 'Less than 1 year', '1–3 years', '4–5 years', 'More than 5 years'].map((exp) => (
              <button
                key={exp}
                type="button"
                onClick={() => onChange({ aiExperience: exp as any })}
                className={`p-2.5 text-xs font-medium rounded-xl border transition-all text-center ${
                  data.aiExperience === exp
                    ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {exp}
              </button>
            ))}
          </div>
          {showErrors && !data.aiExperience && (
            <p className="text-xs text-rose-600">Please select your experience with AI.</p>
          )}
        </div>

        {/* 9. Frequency of Using AI Technologies */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs flex items-center justify-center">9</span>
            <Activity className="w-4 h-4 text-blue-700" />
            <span>Frequency of Using AI Technologies:</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {['Never', 'Rarely', 'Sometimes', 'Often', 'Very Often'].map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => onChange({ aiFrequency: freq as any })}
                className={`p-2.5 text-xs sm:text-sm font-medium rounded-xl border transition-all text-center ${
                  data.aiFrequency === freq
                    ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {freq}
              </button>
            ))}
          </div>
          {showErrors && !data.aiFrequency && (
            <p className="text-xs text-rose-600">Please select frequency of use.</p>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-100 transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Consent Form</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-medium transition-all shadow-sm flex items-center gap-2 hover:shadow-md cursor-pointer"
        >
          <span>Continue to Section B (Personality)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
