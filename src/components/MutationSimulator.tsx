import React from 'react';
import { generateMutations } from '../utils/mutations';
import { calculateEntropy, estimateCrackTime } from '../utils/entropy';
import { ShieldAlert } from 'lucide-react';

interface MutationSimulatorProps {
  password: string;
}

export const MutationSimulator: React.FC<MutationSimulatorProps> = ({ password }) => {
  if (!password) return null;

  const mutations = generateMutations(password);

  if (mutations.length === 0) {
    return (
      <div className="text-center py-4 text-xs font-semibold text-vintage-charcoal/50">
        No mutations generated for this length.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider flex items-center gap-1.5">
          <ShieldAlert className="w-4 h-4 text-vintage-terracotta animate-pulse" />
          Attacker Mutation Simulator
        </h4>
        <span className="px-2 py-0.5 text-[9px] font-bold border border-vintage-charcoal rounded bg-vintage-rose/25 text-vintage-charcoal">
          Simulating Guess Lists
        </span>
      </div>

      <p className="text-[10px] text-vintage-charcoal/70 leading-normal mb-1">
        Brute force scripts automatically mutate user base passwords. Here are the top guesses attackers will try immediately:
      </p>

      <div className="flex flex-col gap-2">
        {mutations.map((mutation, idx) => {
          const { entropy } = calculateEntropy(mutation);
          const time = estimateCrackTime(entropy).offlineGpu;
          
          return (
            <div
              key={idx}
              className="flex justify-between items-center p-2.5 border-2 border-vintage-charcoal rounded-lg bg-cream-100/50 hover:bg-cream-100 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold text-vintage-charcoal/40 font-mono">
                  #{idx + 1}
                </span>
                <span className="text-xs font-bold text-vintage-charcoal font-mono select-all">
                  {mutation}
                </span>
              </div>
              
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] text-vintage-charcoal/50 font-bold uppercase tracking-wider">
                  Cracks In
                </span>
                <span className="px-2.5 py-0.5 text-[10px] font-extrabold border-2 border-vintage-charcoal rounded-full bg-cream-50 text-vintage-rose">
                  {time}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
