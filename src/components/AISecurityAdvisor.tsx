import React from 'react';
import { ShieldAlert, ShieldCheck, Hourglass, Zap, Monitor } from 'lucide-react';
import type { CrackTimeEstimates } from '../utils/entropy';

interface AISecurityAdvisorProps {
  score: number;
  advisorText: string;
  estimates: CrackTimeEstimates;
}

export const AISecurityAdvisor: React.FC<AISecurityAdvisorProps> = ({
  score,
  advisorText,
  estimates
}) => {
  const getScoreStatus = () => {
    if (score < 30) {
      return {
        icon: <ShieldAlert className="w-8 h-8 text-vintage-rose" />,
        borderColor: 'border-vintage-rose',
        bg: 'bg-vintage-rose/5',
        title: 'Critical Security Warning'
      };
    } else if (score < 60) {
      return {
        icon: <ShieldAlert className="w-8 h-8 text-vintage-terracotta" />,
        borderColor: 'border-vintage-terracotta',
        bg: 'bg-vintage-terracotta/5',
        title: 'Suboptimal Password Strength'
      };
    } else {
      return {
        icon: <ShieldCheck className="w-8 h-8 text-vintage-sage" />,
        borderColor: 'border-vintage-sage',
        bg: 'bg-vintage-sage/5',
        title: 'Strong Security Advisor Approved'
      };
    }
  };

  const status = getScoreStatus();

  return (
    <div className="flex flex-col gap-4 mt-2">
      {/* Narrative Card */}
      <div className={`border-2 border-vintage-charcoal ${status.borderColor} ${status.bg} p-4 rounded-xl flex gap-3 items-start relative`}>
        <div className="flex-shrink-0 mt-0.5">
          {status.icon}
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-extrabold text-sm text-vintage-charcoal uppercase tracking-wider">
            {status.title}
          </span>
          <p className="text-xs text-vintage-charcoal/80 leading-relaxed font-medium">
            {advisorText}
          </p>
        </div>
      </div>

      {/* Crack-time Table */}
      <div className="border-2 border-vintage-charcoal rounded-xl overflow-hidden bg-cream-50 p-4 shadow-sketch-lavender">
        <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Hourglass className="w-4 h-4 text-lavender-500" />
          Crack Time Estimates
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Online Throttled */}
          <div className="border-2 border-vintage-charcoal rounded-lg p-3 bg-cream-100 flex flex-col gap-1 shadow-sketch">
            <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-vintage-terracotta" />
              Online Throttled
            </span>
            <span className="text-sm font-extrabold text-vintage-charcoal">
              {estimates.onlineThrottled}
            </span>
            <span className="text-[9px] text-vintage-charcoal/60 leading-tight">
              Rate-limited logins (100 guesses/sec). Safe against web portals.
            </span>
          </div>

          {/* Online Unthrottled */}
          <div className="border-2 border-vintage-charcoal rounded-lg p-3 bg-cream-100 flex flex-col gap-1 shadow-sketch">
            <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest flex items-center gap-1">
              <Monitor className="w-3.5 h-3.5 text-lavender-600" />
              Online Unthrottled
            </span>
            <span className="text-sm font-extrabold text-vintage-charcoal">
              {estimates.onlineUnthrottled}
            </span>
            <span className="text-[9px] text-vintage-charcoal/60 leading-tight">
              Standard web APIs (100,000 guesses/sec). Brute-force spraying.
            </span>
          </div>

          {/* Offline GPU Hash Cracking */}
          <div className="border-2 border-vintage-charcoal rounded-lg p-3 bg-cream-100 flex flex-col gap-1 shadow-sketch">
            <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-vintage-rose" />
              Offline GPU Attack
            </span>
            <span className={`text-sm font-extrabold ${score < 50 ? 'text-vintage-rose' : 'text-vintage-sage'}`}>
              {estimates.offlineGpu}
            </span>
            <span className="text-[9px] text-vintage-charcoal/60 leading-tight">
              Offline GPU clusters (10B guesses/sec). Decrypting leaked hashes.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
