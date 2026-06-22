import React from 'react';
import { Check, X, ClipboardCheck } from 'lucide-react';
import type { PolicyCompliance } from '../utils/strengthEngine';

interface PolicyCheckerProps {
  policies: PolicyCompliance[];
}

export const PolicyChecker: React.FC<PolicyCheckerProps> = ({ policies }) => {
  if (!policies || policies.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider flex items-center gap-1.5 mb-1">
        <ClipboardCheck className="w-4 h-4 text-lavender-500" />
        Organization Policy Checker
      </h4>

      <div className="flex flex-col gap-3">
        {policies.map((policy, idx) => {
          const passCount = policy.rules.filter((r) => r.passed).length;
          
          return (
            <div
              key={idx}
              className={`border-2 border-vintage-charcoal rounded-xl p-4 bg-cream-50 transition-all duration-300 shadow-sketch`}
            >
              {/* Policy Header */}
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  {policy.passed ? (
                    <div className="p-1 border-2 border-vintage-charcoal bg-vintage-sage rounded-full">
                      <Check className="w-3.5 h-3.5 text-vintage-charcoal" />
                    </div>
                  ) : (
                    <div className="p-1 border-2 border-vintage-charcoal bg-vintage-rose rounded-full">
                      <X className="w-3.5 h-3.5 text-vintage-charcoal" />
                    </div>
                  )}
                  <span className="text-xs font-extrabold text-vintage-charcoal">
                    {policy.name}
                  </span>
                </div>
                
                <span className="text-[10px] font-extrabold text-vintage-charcoal/60 bg-cream-200 px-2 py-0.5 border border-vintage-charcoal rounded">
                  {passCount} / {policy.rules.length} Passed
                </span>
              </div>

              {/* Policy Checklist Rules */}
              <div className="flex flex-col gap-1.5 pl-7">
                {policy.rules.map((rule, ruleIdx) => (
                  <div key={ruleIdx} className="flex items-center gap-2">
                    {rule.passed ? (
                      <span className="text-vintage-sage text-xs font-extrabold">✓</span>
                    ) : (
                      <span className="text-vintage-rose text-xs font-extrabold">✗</span>
                    )}
                    <span className={`text-[11px] font-medium leading-tight ${rule.passed ? 'text-vintage-charcoal/80' : 'text-vintage-charcoal/45LineThrough line-through opacity-60'}`}>
                      {rule.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
