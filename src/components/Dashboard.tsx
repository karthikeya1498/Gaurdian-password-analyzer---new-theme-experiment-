import React, { useState } from 'react';
import { useAnalytics } from '../context/AnalyticsContext';
import { BarChart, Trash2, ShieldAlert, Calendar, Plus, X, User } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { history, personalInfo, clearHistory, updatePersonalInfo } = useAnalytics();
  const [newInfoField, setNewInfoField] = useState('');

  // 1. Calculate general stats
  const totalChecks = history.length;
  
  const avgScore = totalChecks > 0 
    ? Math.round(history.reduce((acc, curr) => acc + curr.score, 0) / totalChecks) 
    : 0;

  const weakCount = history.filter(r => r.score <= 25).length;
  const mediumCount = history.filter(r => r.score > 25 && r.score <= 55).length;
  const strongCount = history.filter(r => r.score > 55 && r.score <= 80).length;
  const veryStrongCount = history.filter(r => r.score > 80).length;

  const breachCount = history.filter(r => r.isBreached).length;
  const breachRate = totalChecks > 0 ? Math.round((breachCount / totalChecks) * 100) : 0;

  // Policies compliance
  const totalPassedPolicies = history.reduce((acc, curr) => acc + curr.policiesPassed, 0);
  const totalPoliciesPossible = history.reduce((acc, curr) => acc + curr.totalPolicies, 0);
  const complianceRate = totalPoliciesPossible > 0 
    ? Math.round((totalPassedPolicies / totalPoliciesPossible) * 100) 
    : 0;

  // 2. Personal info list handlers
  const handleAddInfo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newInfoField.trim().length >= 3) {
      if (!personalInfo.includes(newInfoField.trim())) {
        updatePersonalInfo([...personalInfo, newInfoField.trim()]);
      }
      setNewInfoField('');
    }
  };

  const handleRemoveInfo = (item: string) => {
    updatePersonalInfo(personalInfo.filter(x => x !== item));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Overview Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Card 1: Avg Score */}
        <div className="border-2 border-vintage-charcoal rounded-xl p-4 bg-cream-50 shadow-sketch flex flex-col gap-1">
          <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest">
            Average Strength
          </span>
          <span className="text-3xl font-extrabold text-vintage-charcoal">
            {avgScore}/100
          </span>
          <div className="w-full bg-cream-200 h-2 border border-vintage-charcoal rounded-full overflow-hidden mt-1">
            <div 
              className={`h-full ${avgScore > 75 ? 'bg-vintage-sage' : avgScore > 45 ? 'bg-vintage-terracotta' : 'bg-vintage-rose'}`} 
              style={{ width: `${avgScore}%` }} 
            />
          </div>
        </div>

        {/* Card 2: Breach Rate */}
        <div className="border-2 border-vintage-charcoal rounded-xl p-4 bg-cream-50 shadow-sketch flex flex-col gap-1">
          <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest">
            Breach Rate
          </span>
          <span className={`text-3xl font-extrabold ${breachRate > 20 ? 'text-vintage-rose' : 'text-vintage-charcoal'}`}>
            {breachRate}%
          </span>
          <span className="text-[9px] text-vintage-charcoal/60 leading-normal">
            {breachCount} out of {totalChecks} checks found in leak databases.
          </span>
        </div>

        {/* Card 3: Compliance Rate */}
        <div className="border-2 border-vintage-charcoal rounded-xl p-4 bg-cream-50 shadow-sketch flex flex-col gap-1">
          <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest">
            Policy Compliance
          </span>
          <span className="text-3xl font-extrabold text-vintage-charcoal">
            {complianceRate}%
          </span>
          <span className="text-[9px] text-vintage-charcoal/60 leading-normal">
            Aggregated success across all organization standards.
          </span>
        </div>

        {/* Card 4: Total Checked */}
        <div className="border-2 border-vintage-charcoal rounded-xl p-4 bg-cream-50 shadow-sketch flex flex-col gap-1">
          <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest">
            Total Analyzed
          </span>
          <span className="text-3xl font-extrabold text-vintage-charcoal">
            {totalChecks}
          </span>
          <span className="text-[9px] text-vintage-charcoal/60 leading-normal">
            Active audit checks stored locally in browser storage.
          </span>
        </div>
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Visual stats & Personal Identifiers */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          
          {/* Distribution chart */}
          <div className="border-2 border-vintage-charcoal rounded-xl p-5 bg-cream-50 shadow-sketch">
            <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BarChart className="w-4 h-4 text-lavender-500" />
              Security Risk Levels
            </h4>

            {totalChecks === 0 ? (
              <div className="text-center py-8 text-xs font-semibold text-vintage-charcoal/40">
                No data available. Check some passwords to generate analytics!
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {/* Very Strong */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-[10px] font-extrabold text-vintage-charcoal">
                    <span>Very Strong</span>
                    <span>{veryStrongCount} ({Math.round((veryStrongCount/totalChecks)*100)}%)</span>
                  </div>
                  <div className="w-full bg-cream-200 h-2.5 border border-vintage-charcoal rounded-full overflow-hidden">
                    <div className="bg-lavender-400 h-full" style={{ width: `${(veryStrongCount/totalChecks)*100}%` }} />
                  </div>
                </div>

                {/* Strong */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-[10px] font-extrabold text-vintage-charcoal">
                    <span>Strong</span>
                    <span>{strongCount} ({Math.round((strongCount/totalChecks)*100)}%)</span>
                  </div>
                  <div className="w-full bg-cream-200 h-2.5 border border-vintage-charcoal rounded-full overflow-hidden">
                    <div className="bg-vintage-sage h-full" style={{ width: `${(strongCount/totalChecks)*100}%` }} />
                  </div>
                </div>

                {/* Medium */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-[10px] font-extrabold text-vintage-charcoal">
                    <span>Medium</span>
                    <span>{mediumCount} ({Math.round((mediumCount/totalChecks)*100)}%)</span>
                  </div>
                  <div className="w-full bg-cream-200 h-2.5 border border-vintage-charcoal rounded-full overflow-hidden">
                    <div className="bg-vintage-terracotta h-full" style={{ width: `${(mediumCount/totalChecks)*100}%` }} />
                  </div>
                </div>

                {/* Weak */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-[10px] font-extrabold text-vintage-charcoal">
                    <span>Weak</span>
                    <span>{weakCount} ({Math.round((weakCount/totalChecks)*100)}%)</span>
                  </div>
                  <div className="w-full bg-cream-200 h-2.5 border border-vintage-charcoal rounded-full overflow-hidden">
                    <div className="bg-vintage-rose h-full" style={{ width: `${(weakCount/totalChecks)*100}%` }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Personal Info configuration */}
          <div className="border-2 border-vintage-charcoal rounded-xl p-5 bg-cream-50 shadow-sketch">
            <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <User className="w-4 h-4 text-lavender-500" />
              Personal Info Scanner
            </h4>
            <p className="text-[10px] text-vintage-charcoal/60 leading-normal mb-3">
              Add terms (e.g. name, date of birth, pet name) to check if your password contains predictable personal identifiers.
            </p>

            <form onSubmit={handleAddInfo} className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="e.g. Charlie, 1994, admin"
                value={newInfoField}
                onChange={(e) => setNewInfoField(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs font-bold input-sketch"
              />
              <button
                type="submit"
                className="px-3 border-2 border-vintage-charcoal rounded-lg bg-lavender-300 hover:bg-lavender-400 hover:shadow-sketch active:translate-y-0.5 active:shadow-none transition-all duration-150"
              >
                <Plus className="w-4 h-4 text-vintage-charcoal" />
              </button>
            </form>

            <div className="flex flex-wrap gap-1.5">
              {personalInfo.length === 0 ? (
                <span className="text-[10px] italic text-vintage-charcoal/40 p-1">
                  No terms added.
                </span>
              ) : (
                personalInfo.map((info) => (
                  <span
                    key={info}
                    className="flex items-center gap-1 text-[10px] font-extrabold border-2 border-vintage-charcoal bg-cream-100 px-2 py-0.5 rounded-full"
                  >
                    {info}
                    <button
                      type="button"
                      onClick={() => handleRemoveInfo(info)}
                      className="text-vintage-charcoal/50 hover:text-vintage-rose"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Historical Logs */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="border-2 border-vintage-charcoal rounded-xl p-5 bg-cream-50 shadow-sketch flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-lavender-500" />
                Audited Password History
              </h4>
              
              {history.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="flex items-center gap-1 text-[10px] font-extrabold text-vintage-rose border-2 border-transparent hover:border-vintage-rose/30 px-2 py-1 rounded transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear History
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center flex-1">
                <span className="text-3xl mb-2">🛡️</span>
                <span className="text-xs font-bold text-vintage-charcoal/50">
                  Your password audit trail is empty.
                </span>
                <span className="text-[10px] text-vintage-charcoal/40 leading-normal max-w-xs mt-1">
                  Audit results are compiled here locally in real-time. Raw passwords are never stored.
                </span>
              </div>
            ) : (
              <div className="flex flex-col gap-2 overflow-y-auto max-h-[380px] pr-1">
                {history.map((record) => {
                  // Determine label color
                  const badgeColor = 
                    record.label === 'Weak' ? 'bg-vintage-rose text-vintage-charcoal border-vintage-rose/40' :
                    record.label === 'Medium' ? 'bg-vintage-terracotta/20 text-vintage-terracotta border-vintage-terracotta/40' :
                    record.label === 'Strong' ? 'bg-vintage-sage/35 text-vintage-sage border-vintage-sage/50' :
                    'bg-lavender-300 text-vintage-charcoal border-lavender-400/50';

                  return (
                    <div
                      key={record.id}
                      className="border-2 border-vintage-charcoal rounded-xl p-3 bg-cream-100/50 hover:bg-cream-100 flex flex-col md:flex-row md:items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 text-[9px] font-extrabold border rounded-full ${badgeColor}`}>
                            {record.label}
                          </span>
                          <span className="text-xs font-extrabold text-vintage-charcoal">
                            Score: {record.score}/100
                          </span>
                          {record.isBreached && (
                            <span className="px-2 py-0.5 text-[9px] font-bold bg-vintage-rose/20 text-vintage-rose border border-vintage-rose/30 rounded flex items-center gap-1 animate-pulse">
                              <ShieldAlert className="w-3 h-3" />
                              Leaked
                            </span>
                          )}
                        </div>
                        <span className="text-[9px] text-vintage-charcoal/50 font-medium">
                          {new Date(record.timestamp).toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-[10px] font-bold text-vintage-charcoal/70">
                        <span>Len: <strong className="font-mono">{record.length}</strong></span>
                        <span>Entropy: <strong className="font-mono">{record.entropy}</strong></span>
                        <span>Compliance: <strong className="font-mono">{record.policiesPassed}/{record.totalPolicies}</strong></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
