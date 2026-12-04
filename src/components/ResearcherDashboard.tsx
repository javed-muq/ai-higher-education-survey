import React, { useState, useEffect, useCallback } from 'react';
import { SurveyResponse } from '../types/survey';
import { exportToCSV, calculateMetrics } from '../utils/metrics';
import { 
  BarChart3, 
  Download, 
  Users, 
  Search, 
  Trash2, 
  Eye, 
  RefreshCw, 
  Layers,
  Sparkles,
  X,
  Lock,
  LogOut,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  Loader2,
  ArrowLeft,
  UserCheck
} from 'lucide-react';

interface ResearcherDashboardProps {
  authToken: string | null;
  researcherUsername: string | null;
  onAuthSuccess: (token: string, username: string) => void;
  onLogout: () => void;
  onReturnToSurvey: () => void;
}

export const ResearcherDashboard: React.FC<ResearcherDashboardProps> = ({
  authToken,
  researcherUsername,
  onAuthSuccess,
  onLogout,
  onReturnToSurvey
}) => {
  // Auth state
  const [authChecking, setAuthChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Form state
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard data state
  const [responses, setResponses] = useState<SurveyResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGroup, setFilterGroup] = useState('all');
  const [selectedResponse, setSelectedResponse] = useState<SurveyResponse | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const checkAuthStatus = useCallback(async () => {
    setAuthChecking(true);
    try {
      const headers: Record<string, string> = {};
      if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
      }
      const res = await fetch('/api/auth/status', { headers });
      const data = await res.json();
      setNeedsSetup(Boolean(data.needsSetup));
      setIsAuthenticated(Boolean(data.authenticated));
      if (!data.authenticated && authToken) {
        onLogout();
      }
    } catch (err) {
      console.error('Failed to verify researcher auth status:', err);
      setIsAuthenticated(false);
    } finally {
      setAuthChecking(false);
    }
  }, [authToken, onLogout]);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  const fetchResponses = useCallback(async () => {
    if (!authToken) return;
    setLoading(true);
    try {
      const res = await fetch('/api/survey/responses', {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        onLogout();
        return;
      }
      const data = await res.json();
      if (data.success && Array.isArray(data.responses)) {
        const enriched = data.responses.map((r: any) => {
          if (!r.calculatedMetrics) {
            r.calculatedMetrics = calculateMetrics(r.personality, r.culture, r.technology, r.behavioralIntention, r.trustInAi);
          }
          return r;
        });
        setResponses(enriched);
      }
    } catch (err) {
      console.error('Failed to load responses from API:', err);
    } finally {
      setLoading(false);
    }
  }, [authToken, onLogout]);

  useEffect(() => {
    if (isAuthenticated && authToken) {
      fetchResponses();
    }
  }, [isAuthenticated, authToken, fetchResponses]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const trimmedUser = usernameInput.trim();
    if (!trimmedUser || !passwordInput) {
      setAuthError('Please enter both username and password.');
      return;
    }

    if (needsSetup) {
      if (trimmedUser.length < 3) {
        setAuthError('Username must be at least 3 characters.');
        return;
      }
      if (passwordInput.length < 6) {
        setAuthError('Password must be at least 6 characters.');
        return;
      }
      if (passwordInput !== confirmPasswordInput) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const endpoint = needsSetup ? '/api/auth/setup' : '/api/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: trimmedUser,
          password: passwordInput
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.token) {
        setAuthError(data.error || 'Authentication failed. Please check your credentials.');
        if (res.status === 403 && needsSetup) {
          setNeedsSetup(false);
        }
        return;
      }

      setPasswordInput('');
      setConfirmPasswordInput('');
      setIsAuthenticated(true);
      setNeedsSetup(false);
      onAuthSuccess(data.token, data.username || trimmedUser);
    } catch (err) {
      setAuthError('Network error while authenticating. Please try again.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleExportCSV = () => {
    if (responses.length === 0) return;
    const csvData = exportToCSV(responses);
    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `UOG_AI_Survey_SPSS_Dataset_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = async (id: string) => {
    if (!authToken) return;
    try {
      const res = await fetch(`/api/survey/responses/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });
      if (res.status === 401) {
        setIsAuthenticated(false);
        onLogout();
        return;
      }
      if (res.ok) {
        setResponses(prev => prev.filter(r => r.id !== id));
        setPendingDeleteId(null);
      }
    } catch (err) {
      console.error('Failed to delete response:', err);
    }
  };

  // Auth loading state
  if (authChecking) {
    return (
      <div className="max-w-md mx-auto py-16">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center space-y-3">
          <Loader2 className="w-7 h-7 animate-spin text-blue-900 mx-auto" />
          <p className="text-sm font-medium text-slate-600">
            Verifying researcher session...
          </p>
        </div>
      </div>
    );
  }

  // Auth gate (First-run Setup or Login)
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-8 sm:py-12 pb-16">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 sm:p-8 text-white text-center space-y-4">
            <div className="h-16 px-3 py-2 rounded-xl bg-white shadow-md inline-flex items-center justify-center mx-auto">
              <img
                src="/assets/aistudio/University_of_Gujrat__Gujrat_0660436c.png"
                alt="University of Gujrat Logo"
                className="h-full w-auto object-contain"
              />
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-blue-800/60 border border-blue-600/40 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                {needsSetup ? <ShieldCheck className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                <span>{needsSetup ? 'First-Run Portal Setup' : 'Protected Research Portal'}</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight">
                {needsSetup ? 'Initialize Researcher Credentials' : 'Researcher Portal Sign In'}
              </h1>
              <p className="text-xs text-blue-200 leading-relaxed">
                {needsSetup
                  ? 'Set the administrator username and password to secure survey responses and SPSS/CSV exports.'
                  : 'Enter authorized Department of Statistics researcher credentials to access survey analytics.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit} className="p-6 sm:p-8 space-y-4">
            {authError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="researcher-username" className="block text-xs font-semibold text-slate-700">
                Username
              </label>
              <input
                id="researcher-username"
                type="text"
                autoComplete="username"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Enter researcher username"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-800 focus:border-blue-800 outline-hidden transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="researcher-password" className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="researcher-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-800 focus:border-blue-800 outline-hidden transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {needsSetup && (
              <div className="space-y-1.5">
                <label htmlFor="researcher-confirm-password" className="block text-xs font-semibold text-slate-700">
                  Confirm Password
                </label>
                <input
                  id="researcher-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-800 focus:border-blue-800 outline-hidden transition-all"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-60 text-white text-sm font-semibold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              {authSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{needsSetup ? 'Securing Portal...' : 'Verifying...'}</span>
                </>
              ) : (
                <>
                  {needsSetup ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  <span>{needsSetup ? 'Save & Unlock Portal' : 'Unlock Researcher Portal'}</span>
                </>
              )}
            </button>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={onReturnToSurvey}
                className="text-slate-500 hover:text-blue-900 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Survey</span>
              </button>
              <span className="text-slate-400">UOG Statistics</span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Filtered responses
  const filtered = responses.filter(r => {
    const matchSearch = 
      r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.demographics.universityName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGroup = filterGroup === 'all' || r.demographics.respondentGroup === filterGroup;
    return matchSearch && matchGroup;
  });

  // Calculate aggregates
  const totalCount = responses.length;
  const avgTrust = totalCount > 0 
    ? (responses.reduce((sum, r) => sum + (r.calculatedMetrics?.trustScores.overallTrust || 0), 0) / totalCount).toFixed(2)
    : '0.00';
  const avgBi = totalCount > 0 
    ? (responses.reduce((sum, r) => sum + (r.calculatedMetrics?.behavioralIntentionScore || 0), 0) / totalCount).toFixed(2)
    : '0.00';
  const avgPe = totalCount > 0 
    ? (responses.reduce((sum, r) => sum + (r.calculatedMetrics?.techScores.performanceExpectancy || 0), 0) / totalCount).toFixed(2)
    : '0.00';

  // Culture averages
  const clanAvg = totalCount > 0 
    ? (responses.reduce((sum, r) => sum + (r.calculatedMetrics?.cultureScores.clan || 0), 0) / totalCount).toFixed(1)
    : '0.0';
  const adhocAvg = totalCount > 0 
    ? (responses.reduce((sum, r) => sum + (r.calculatedMetrics?.cultureScores.adhocracy || 0), 0) / totalCount).toFixed(1)
    : '0.0';
  const marketAvg = totalCount > 0 
    ? (responses.reduce((sum, r) => sum + (r.calculatedMetrics?.cultureScores.market || 0), 0) / totalCount).toFixed(1)
    : '0.0';
  const hierAvg = totalCount > 0 
    ? (responses.reduce((sum, r) => sum + (r.calculatedMetrics?.cultureScores.hierarchy || 0), 0) / totalCount).toFixed(1)
    : '0.0';

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">
      {/* Dashboard Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              University of Gujrat · Department of Statistics
            </span>
            {researcherUsername && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-blue-50 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-full">
                <UserCheck className="w-3 h-3" />
                <span>{researcherUsername}</span>
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Survey Research Portal & Data Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time participant data collection, construct indices, and SPSS/CSV export.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={fetchResponses}
            className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
            title="Refresh responses"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            disabled={totalCount === 0}
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-medium flex items-center gap-2 transition-all shadow-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export SPSS/CSV ({totalCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsAuthenticated(false);
              onLogout();
            }}
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Lock Researcher Portal"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Portal</span>
          </button>
        </div>
      </div>

      {/* Aggregate Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Total Submissions</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            {totalCount}
          </div>
          <span className="text-[11px] text-emerald-600 font-medium">100% consent rate</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Mean Trust in AI</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            {avgTrust} <span className="text-xs text-slate-400 font-normal">/ 5.0</span>
          </div>
          <span className="text-[11px] text-slate-500">Across Competence, Benevolence, Integrity</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Behavioral Intention</span>
            <BarChart3 className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            {avgBi} <span className="text-xs text-slate-400 font-normal">/ 5.0</span>
          </div>
          <span className="text-[11px] text-slate-500">Intention to continue using AI</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Performance Exp.</span>
            <Layers className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            {avgPe} <span className="text-xs text-slate-400 font-normal">/ 5.0</span>
          </div>
          <span className="text-[11px] text-slate-500">Productivity & effectiveness impact</span>
        </div>
      </div>

      {/* Model Constructs Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Culture Profile Breakdown (OCAI) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              Institutional Culture Distribution (OCAI Mean Points)
            </h3>
            <span className="text-xs text-slate-400">Constant Sum (100 pts)</span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-slate-700">Option A: Clan Culture (Mentoring & Family)</span>
                <span className="font-mono font-bold text-teal-700">{clanAvg} pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-teal-600 rounded-full" style={{ width: `${Math.min(100, Number(clanAvg))}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-slate-700">Option B: Adhocracy Culture (Innovation & Risk)</span>
                <span className="font-mono font-bold text-indigo-700">{adhocAvg} pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${Math.min(100, Number(adhocAvg))}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-slate-700">Option C: Market Culture (Competitive & Results)</span>
                <span className="font-mono font-bold text-amber-700">{marketAvg} pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-600 rounded-full" style={{ width: `${Math.min(100, Number(marketAvg))}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-slate-700">Option D: Hierarchy Culture (Formal & Controlled)</span>
                <span className="font-mono font-bold text-slate-700">{hierAvg} pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-slate-600 rounded-full" style={{ width: `${Math.min(100, Number(hierAvg))}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Demographics Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              Sample Participant Demographics
            </h3>
            <span className="text-xs text-slate-400">Higher Education Punjab</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
              <span className="text-xs font-semibold text-slate-600 block">Respondent Groups</span>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Students</span>
                  <span className="font-mono font-bold">
                    {responses.filter(r => r.demographics.respondentGroup === 'Student').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Faculty</span>
                  <span className="font-mono font-bold">
                    {responses.filter(r => r.demographics.respondentGroup === 'Faculty Member').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Admin Staff</span>
                  <span className="font-mono font-bold">
                    {responses.filter(r => r.demographics.respondentGroup === 'Administrative Staff').length}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
              <span className="text-xs font-semibold text-slate-600 block">Institution Sector</span>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Public Universities</span>
                  <span className="font-mono font-bold">
                    {responses.filter(r => r.demographics.institutionType === 'Public').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Private Universities</span>
                  <span className="font-mono font-bold">
                    {responses.filter(r => r.demographics.institutionType === 'Private').length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 text-xs text-blue-900 leading-relaxed">
            Data ready for Structural Equation Modeling (SEM), Confirmatory Factor Analysis (CFA), and Multiple Regression in SPSS/Amos/R.
          </div>
        </div>
      </div>

      {/* Response Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Table Filter Controls */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-slate-900 text-base">
              Recorded Survey Submissions
            </h3>
            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-mono">
              {filtered.length} records
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search university or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-700 outline-hidden w-48 sm:w-60"
              />
            </div>

            {/* Filter by group */}
            <select
              value={filterGroup}
              onChange={(e) => setFilterGroup(e.target.value)}
              className="py-1.5 px-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-hidden"
            >
              <option value="all">All Groups</option>
              <option value="Student">Students</option>
              <option value="Faculty Member">Faculty</option>
              <option value="Administrative Staff">Admin Staff</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Response ID</th>
                <th className="py-3 px-4">University</th>
                <th className="py-3 px-4">Group</th>
                <th className="py-3 px-4">Qualification</th>
                <th className="py-3 px-4 text-center">Trust (F)</th>
                <th className="py-3 px-4 text-center">BI (E)</th>
                <th className="py-3 px-4 text-center">PE (D1)</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-400">
                    No survey responses found matching your criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-blue-900">
                      {row.id}
                    </td>
                    <td className="py-3 px-4 max-w-[200px] truncate" title={row.demographics.universityName}>
                      {row.demographics.universityName}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px]">
                        {row.demographics.respondentGroup}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {row.demographics.qualification}
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-bold text-blue-700">
                      {row.calculatedMetrics?.trustScores.overallTrust}
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-bold text-indigo-700">
                      {row.calculatedMetrics?.behavioralIntentionScore}
                    </td>
                    <td className="py-3 px-4 text-center font-mono font-bold text-teal-700">
                      {row.calculatedMetrics?.techScores.performanceExpectancy}
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">
                      {new Date(row.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedResponse(row)}
                          className="p-1.5 rounded-md hover:bg-blue-50 text-blue-700 transition-colors cursor-pointer"
                          title="View complete record"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {pendingDeleteId === row.id ? (
                          <div className="flex items-center gap-1 ml-1">
                            <button
                              type="button"
                              onClick={() => handleDelete(row.id)}
                              className="px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-semibold hover:bg-rose-700 cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              className="px-2 py-1 rounded bg-slate-200 text-slate-700 text-[10px] font-medium hover:bg-slate-300 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(row.id)}
                            className="p-1.5 rounded-md hover:bg-rose-50 text-rose-600 transition-colors cursor-pointer"
                            title="Delete response"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Response Detail Modal */}
      {selectedResponse && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono uppercase text-blue-700 font-bold">
                  {selectedResponse.id}
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Individual Survey Submission Record
                </h3>
                <p className="text-xs text-slate-500">
                  Submitted: {new Date(selectedResponse.submittedAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedResponse(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Demographics view */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Demographics
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl">
                <div><span className="text-slate-500">Institution:</span> {selectedResponse.demographics.universityName}</div>
                <div><span className="text-slate-500">Sector:</span> {selectedResponse.demographics.institutionType}</div>
                <div><span className="text-slate-500">Role:</span> {selectedResponse.demographics.respondentGroup}</div>
                <div><span className="text-slate-500">Gender / Age:</span> {selectedResponse.demographics.gender}, {selectedResponse.demographics.ageGroup}</div>
                <div><span className="text-slate-500">Qualification:</span> {selectedResponse.demographics.qualification}</div>
                <div><span className="text-slate-500">AI Experience:</span> {selectedResponse.demographics.aiExperience} ({selectedResponse.demographics.aiFrequency})</div>
              </div>
            </div>

            {/* Computed Constructs */}
            {selectedResponse.calculatedMetrics && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Calculated Academic Constructs
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                  <div className="p-2 rounded-lg bg-blue-50">
                    <span className="text-[10px] text-slate-500 block">Trust in AI</span>
                    <span className="font-bold text-blue-900 font-mono">
                      {selectedResponse.calculatedMetrics.trustScores.overallTrust}
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-indigo-50">
                    <span className="text-[10px] text-slate-500 block">Behavioral Intention</span>
                    <span className="font-bold text-indigo-900 font-mono">
                      {selectedResponse.calculatedMetrics.behavioralIntentionScore}
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-teal-50">
                    <span className="text-[10px] text-slate-500 block">Performance Exp.</span>
                    <span className="font-bold text-teal-900 font-mono">
                      {selectedResponse.calculatedMetrics.techScores.performanceExpectancy}
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-purple-50">
                    <span className="text-[10px] text-slate-500 block">Effort Exp.</span>
                    <span className="font-bold text-purple-900 font-mono">
                      {selectedResponse.calculatedMetrics.techScores.effortExpectancy}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* OCAI Culture Scores */}
            {selectedResponse.calculatedMetrics?.cultureScores && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  OCAI Culture Profile
                </h4>
                <div className="grid grid-cols-4 gap-2 text-center text-xs bg-slate-50 p-3 rounded-xl font-mono">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Clan (A)</span>
                    <span className="font-bold text-teal-700">{selectedResponse.calculatedMetrics.cultureScores.clan} pts</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Adhocracy (B)</span>
                    <span className="font-bold text-indigo-700">{selectedResponse.calculatedMetrics.cultureScores.adhocracy} pts</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Market (C)</span>
                    <span className="font-bold text-amber-700">{selectedResponse.calculatedMetrics.cultureScores.market} pts</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Hierarchy (D)</span>
                    <span className="font-bold text-slate-700">{selectedResponse.calculatedMetrics.cultureScores.hierarchy} pts</span>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedResponse(null)}
                className="px-4 py-2 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
