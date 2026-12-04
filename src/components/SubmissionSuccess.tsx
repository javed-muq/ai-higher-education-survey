import React from 'react';
import { SurveyResponse } from '../types/survey';
import { 
  CheckCircle, 
  Download, 
  RotateCcw, 
  Award, 
  BarChart, 
  Sparkles,
  Heart
} from 'lucide-react';

interface SubmissionSuccessProps {
  response: SurveyResponse;
  onNewSurvey: () => void;
}

export const SubmissionSuccess: React.FC<SubmissionSuccessProps> = ({
  response,
  onNewSurvey
}) => {
  const m = response.calculatedMetrics;

  const handleDownloadReceipt = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(response, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `UOG_Survey_Receipt_${response.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      {/* Thank You Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm text-center space-y-6 relative overflow-hidden">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-xs">
          <CheckCircle className="w-8 h-8" />
        </div>

        <div className="space-y-3">
          <span className="text-xs font-serif italic text-blue-800 text-lg sm:text-xl block">
            Thank You!
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Your Survey Response Has Been Recorded
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Thank you very much for your time and valuable responses. Your participation in this study is highly appreciated and will contribute to a better understanding of the role of AI technologies in higher education.
          </p>
        </div>

        {/* Official Motto Callout */}
        <div className="py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white inline-block max-w-md mx-auto shadow-sm">
          <div className="flex items-center justify-center gap-2 text-amber-300 font-serif italic text-base">
            <Heart className="w-4 h-4 fill-amber-300" />
            <span>Together for a Smarter Tomorrow</span>
          </div>
          <p className="text-xs text-blue-200 mt-1">
            Department of Statistics · University of Gujrat
          </p>
        </div>

        {/* Submission Details */}
        <div className="bg-slate-50 rounded-2xl p-4 sm:p-6 border border-slate-200 text-left space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <span className="text-xs text-slate-400 block uppercase tracking-wider font-semibold">
                Anonymous Response ID
              </span>
              <span className="text-sm font-bold font-mono text-slate-800">
                {response.id}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block uppercase tracking-wider font-semibold">
                Submission Timestamp
              </span>
              <span className="text-xs font-mono text-slate-600">
                {new Date(response.submittedAt).toLocaleString()}
              </span>
            </div>
          </div>

          {/* Construct Summary Preview */}
          {m && (
            <div className="space-y-3 pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                Aggregated Constructs (Statistical Model)
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Trust in AI</span>
                  <span className="text-base font-bold text-blue-900 font-mono">
                    {m.trustScores.overallTrust} / 5
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Behavioral Intention</span>
                  <span className="text-base font-bold text-indigo-900 font-mono">
                    {m.behavioralIntentionScore} / 5
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Performance Exp.</span>
                  <span className="text-base font-bold text-teal-900 font-mono">
                    {m.techScores.performanceExpectancy} / 5
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">Top Culture Trait</span>
                  <span className="text-xs font-bold text-amber-900 capitalize block truncate mt-1">
                    {Object.entries(m.cultureScores).sort((a, b) => b[1] - a[1])[0][0]} ({Math.max(...Object.values(m.cultureScores))}%)
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <button
            type="button"
            onClick={handleDownloadReceipt}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Download Submission Receipt (JSON)</span>
          </button>

          <button
            type="button"
            onClick={onNewSurvey}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-medium flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Submit Another Response</span>
          </button>
        </div>
      </div>

      {/* Institutional Address Footnote */}
      <div className="text-center text-xs text-slate-400 space-y-1">
        <p className="font-semibold text-slate-600">Department of Statistics, University of Gujrat</p>
        <p>Hafiz Hayat Campus, Gujrat, Punjab, Pakistan</p>
      </div>
    </div>
  );
};
