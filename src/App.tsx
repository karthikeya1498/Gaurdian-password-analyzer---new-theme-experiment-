import React, { useState, useEffect } from 'react';
import { AnalyticsProvider, useAnalytics } from './context/AnalyticsContext';
import { analyzePassword } from './utils/strengthEngine';
import { estimateCrackTime } from './utils/entropy';
import { checkPasswordBreach } from './utils/breachCheck';
import { InteractiveCard } from './components/InteractiveCard';
import { CircularGauge } from './components/CircularGauge';
import { PasswordInput } from './components/PasswordInput';
import { PasswordHeatmap } from './components/PasswordHeatmap';
import { AISecurityAdvisor } from './components/AISecurityAdvisor';
import { MutationSimulator } from './components/MutationSimulator';
import { PolicyChecker } from './components/PolicyChecker';
import { PasswordGenerator } from './components/PasswordGenerator';
import { Dashboard as DashboardTab } from './components/Dashboard';
import { Education as EducationTab } from './components/Education';
import { Shield, Sparkles, LayoutDashboard, Key, BookOpen, AlertTriangle } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'auditor' | 'generator' | 'dashboard' | 'education'>('auditor');
  const [password, setPassword] = useState('');
  const [checkingBreach, setCheckingBreach] = useState(false);
  const [breachResult, setBreachResult] = useState<{ isBreached: boolean; count: number }>({ isBreached: false, count: 0 });
  const [auditRecorded, setAuditRecorded] = useState(false);

  // Global mouse coordinates for cursor trailing lavender glow
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { personalInfo, addRecord } = useAnalytics();

  // Mouse move listener for the background trailing light
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Run strength analysis
  const analysis = analyzePassword(password, personalInfo);

  // Debounce breach check
  useEffect(() => {
    setAuditRecorded(false);
    if (!password) {
      setBreachResult({ isBreached: false, count: 0 });
      return;
    }

    setCheckingBreach(true);
    const delayDebounce = setTimeout(async () => {
      const result = await checkPasswordBreach(password);
      setBreachResult(result);
      setCheckingBreach(false);
    }, 800);

    return () => clearTimeout(delayDebounce);
  }, [password]);

  // Save audit to context history
  const handleRecordAudit = () => {
    if (!password || auditRecorded) return;

    addRecord({
      length: password.length,
      score: analysis.score,
      entropy: analysis.entropy,
      label: analysis.label,
      isBreached: breachResult.isBreached,
      breachCount: breachResult.count,
      policiesPassed: analysis.policies.filter(p => p.passed).length,
      totalPolicies: analysis.policies.length
    });

    setAuditRecorded(true);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center bg-cream-100 py-8 px-4 md:px-8 select-none overflow-x-hidden">
      
      {/* Dynamic radial gradient following the cursor behind cards */}
      <div
        className="fixed pointer-events-none rounded-full w-[450px] h-[450px] opacity-25 z-0 blur-[80px]"
        style={{
          left: `${mousePos.x - 225}px`,
          top: `${mousePos.y - 225}px`,
          background: 'radial-gradient(circle, #B8A4C9 0%, rgba(250, 246, 240, 0) 70%)',
          transition: 'left 0.1s ease-out, top 0.1s ease-out'
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col gap-6">
        
        {/* Title / Header */}
        <InteractiveCard sketchType={1} className="w-full text-center py-4 bg-cream-50">
          <div className="flex items-center justify-center gap-2.5 mb-1">
            <Shield className="w-7 h-7 text-lavender-600" />
            <h1 className="text-xl md:text-2xl font-extrabold text-vintage-charcoal uppercase tracking-wider">
              Guardian Password Analyzer
            </h1>
            <Sparkles className="w-5 h-5 text-lavender-500 animate-pulse" />
          </div>
          <p className="text-xxs md:text-xs text-vintage-charcoal/60 font-semibold uppercase tracking-widest">
            Google-Tier Password Security Audits & Vulnerability Analytics
          </p>
        </InteractiveCard>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => setActiveTab('auditor')}
            className={`border-2 border-vintage-charcoal p-3 text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all duration-200 shadow-sketch hover:-translate-y-0.5 ${
              activeTab === 'auditor'
                ? 'bg-lavender-300 text-vintage-charcoal shadow-sketch-hover translate-y-[-2px]'
                : 'bg-cream-50 text-vintage-charcoal/70 hover:bg-cream-200'
            }`}
          >
            <span className="flex items-center justify-center gap-1.5">
              <Shield className="w-4 h-4" />
              Security Auditor
            </span>
          </button>

          <button
            onClick={() => setActiveTab('generator')}
            className={`border-2 border-vintage-charcoal p-3 text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all duration-200 shadow-sketch hover:-translate-y-0.5 ${
              activeTab === 'generator'
                ? 'bg-lavender-300 text-vintage-charcoal shadow-sketch-hover translate-y-[-2px]'
                : 'bg-cream-50 text-vintage-charcoal/70 hover:bg-cream-200'
            }`}
          >
            <span className="flex items-center justify-center gap-1.5">
              <Key className="w-4 h-4" />
              Generator
            </span>
          </button>

          <button
            onClick={() => setActiveTab('dashboard')}
            className={`border-2 border-vintage-charcoal p-3 text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all duration-200 shadow-sketch hover:-translate-y-0.5 ${
              activeTab === 'dashboard'
                ? 'bg-lavender-300 text-vintage-charcoal shadow-sketch-hover translate-y-[-2px]'
                : 'bg-cream-50 text-vintage-charcoal/70 hover:bg-cream-200'
            }`}
          >
            <span className="flex items-center justify-center gap-1.5">
              <LayoutDashboard className="w-4 h-4" />
              Analytics Board
            </span>
          </button>

          <button
            onClick={() => setActiveTab('education')}
            className={`border-2 border-vintage-charcoal p-3 text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all duration-200 shadow-sketch hover:-translate-y-0.5 ${
              activeTab === 'education'
                ? 'bg-lavender-300 text-vintage-charcoal shadow-sketch-hover translate-y-[-2px]'
                : 'bg-cream-50 text-vintage-charcoal/70 hover:bg-cream-200'
            }`}
          >
            <span className="flex items-center justify-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Security Academy
            </span>
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="w-full">
          {activeTab === 'auditor' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Input, Gauge, Heatmap */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                
                {/* Audit Input Card */}
                <InteractiveCard sketchType={1} className="flex flex-col gap-5">
                  <h3 className="font-extrabold text-sm text-vintage-charcoal uppercase tracking-wider">
                    Analyze Password Credentials
                  </h3>
                  
                  <PasswordInput value={password} onChange={setPassword} />

                  {/* HaveIBeenPwned Leak Status Bar */}
                  {password && (
                    <div className={`p-3 border-2 border-vintage-charcoal rounded-xl flex items-center justify-between transition-colors ${
                      checkingBreach ? 'bg-cream-200' :
                      breachResult.isBreached ? 'bg-vintage-rose/25 text-vintage-charcoal animate-wiggle-sketch' :
                      'bg-vintage-sage/35 text-vintage-charcoal'
                    }`}>
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <AlertTriangle className="w-4 h-4" />
                        {checkingBreach ? (
                          <span>Verifying compromised database records...</span>
                        ) : breachResult.isBreached ? (
                          <span>
                            WARNING: Leaked in leaks database! Found <strong className="text-vintage-rose underline font-mono">{breachResult.count.toLocaleString()} times</strong>.
                          </span>
                        ) : (
                          <span>Clean Hash. No recorded compromised events found.</span>
                        )}
                      </div>

                      {/* Log Action Button */}
                      {!checkingBreach && (
                        <button
                          type="button"
                          onClick={handleRecordAudit}
                          disabled={auditRecorded}
                          className={`px-3 py-1 border-2 border-vintage-charcoal text-[10px] font-extrabold uppercase rounded-lg transition-all ${
                            auditRecorded
                              ? 'bg-vintage-sage/40 text-vintage-charcoal/50 cursor-default shadow-none translate-y-0'
                              : 'bg-cream-50 text-vintage-charcoal hover:bg-lavender-200 hover:shadow-sketch active:translate-y-0.5 active:shadow-none'
                          }`}
                        >
                          {auditRecorded ? 'Audited ✓' : 'Save Audit'}
                        </button>
                      )}
                    </div>
                  )}

                  <PasswordHeatmap password={password} />
                </InteractiveCard>

                {/* AI Security Advisor Narrative */}
                {password && (
                  <InteractiveCard sketchType={2}>
                    <AISecurityAdvisor
                      score={analysis.score}
                      advisorText={analysis.advisorText}
                      estimates={{
                        onlineThrottled: estimateCrackTime(analysis.entropy).onlineThrottled,
                        onlineUnthrottled: estimateCrackTime(analysis.entropy).onlineUnthrottled,
                        offlineGpu: analysis.crackTime,
                        rawGpuSeconds: estimateCrackTime(analysis.entropy).rawGpuSeconds
                      }}
                    />
                  </InteractiveCard>
                )}
              </div>

              {/* Right Column: Score Gauge, Policy Checklist, Mutations */}
              <div className="lg:col-span-1 flex flex-col gap-6">
                
                {/* Score circular gauge */}
                <InteractiveCard sketchType={3} className="flex flex-col items-center">
                  <CircularGauge score={analysis.score} label={analysis.label} />
                  
                  {password && (
                    <div className="w-full flex justify-between items-center px-2 py-1.5 border border-dashed border-vintage-charcoal/20 rounded-lg bg-cream-100/50 mt-4 text-[10px] font-bold text-vintage-charcoal">
                      <span>Entropy Strength</span>
                      <span className="font-mono text-lavender-600 font-extrabold">{analysis.entropy} bits</span>
                    </div>
                  )}
                </InteractiveCard>

                {/* Policies compliance */}
                <InteractiveCard sketchType={1}>
                  {password ? (
                    <PolicyChecker policies={analysis.policies} />
                  ) : (
                    <div className="text-center py-8 text-xs font-semibold text-vintage-charcoal/40">
                      Enter a password to check compliance.
                    </div>
                  )}
                </InteractiveCard>

                {/* Attacker guess mutations */}
                {password && (
                  <InteractiveCard sketchType={2}>
                    <MutationSimulator password={password} />
                  </InteractiveCard>
                )}
              </div>
            </div>
          )}

          {activeTab === 'generator' && (
            <InteractiveCard sketchType={1}>
              <PasswordGenerator />
            </InteractiveCard>
          )}

          {activeTab === 'dashboard' && (
            <DashboardTab />
          )}

          {activeTab === 'education' && (
            <EducationTab />
          )}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AnalyticsProvider>
      <MainAppContent />
    </AnalyticsProvider>
  );
}
