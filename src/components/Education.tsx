import React from 'react';
import { BookOpen, Award, ShieldAlert, Sparkles, Key } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      {/* Box 1: Why passphrases rule */}
      <div className="border-2 border-vintage-charcoal rounded-xl p-5 bg-cream-50 shadow-sketch flex flex-col gap-3 relative">
        <div className="absolute top-4 right-4 text-lavender-500 opacity-20">
          <BookOpen className="w-12 h-12" />
        </div>
        
        <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b-2 border-vintage-charcoal/10 pb-2">
          <Sparkles className="w-4.5 h-4.5 text-lavender-500" />
          The Passphrase Strategy
        </h4>

        <p className="text-xs text-vintage-charcoal/80 leading-relaxed font-medium">
          A common mistake is using a short word with complex symbols (e.g., <code className="bg-cream-200 px-1 border border-vintage-charcoal rounded font-mono">P@ssw0rd1!</code>).
          While it seems complex, standard hacker dictionaries and mutation lists guess this instantly.
        </p>

        <p className="text-xs text-vintage-charcoal/80 leading-relaxed font-medium">
          Instead, use a <strong>passphrase</strong>: multiple random, unrelated words strung together (e.g., <code className="bg-cream-200 px-1 border border-vintage-charcoal rounded font-mono">correct-horse-battery-staple</code>).
          Because of the length, the mathematical entropy explodes, making it mathematically impossible for brute-force clusters to guess in centuries, while remaining easy for humans to remember.
        </p>
      </div>

      {/* Box 2: MFA */}
      <div className="border-2 border-vintage-charcoal rounded-xl p-5 bg-cream-50 shadow-sketch flex flex-col gap-3 relative">
        <div className="absolute top-4 right-4 text-vintage-sage opacity-20">
          <Award className="w-12 h-12" />
        </div>

        <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b-2 border-vintage-charcoal/10 pb-2">
          <ShieldAlert className="w-4.5 h-4.5 text-vintage-sage" />
          Defense In Depth: Multi-Factor Authentication
        </h4>

        <p className="text-xs text-vintage-charcoal/80 leading-relaxed font-medium">
          Even the strongest password in the world cannot protect you if the service provider suffers a database breach and your credential is leaked.
        </p>

        <p className="text-xs text-vintage-charcoal/80 leading-relaxed font-medium">
          Always enable <strong>Multi-Factor Authentication (MFA)</strong>:
        </p>
        
        <ul className="text-xs text-vintage-charcoal/80 flex flex-col gap-1 pl-4 list-disc font-medium">
          <li><strong>Authenticator Apps</strong>: Use Google Authenticator, Authy, or Bitwarden to generate time-based codes (TOTP).</li>
          <li><strong>Hardware Keys</strong>: Use physical YubiKeys for absolute resistance against phishing.</li>
          <li>Avoid SMS-based MFA if possible, as it is vulnerable to SIM-swapping.</li>
        </ul>
      </div>

      {/* Box 3: Attack Taxonomy */}
      <div className="border-2 border-vintage-charcoal rounded-xl p-5 bg-cream-50 shadow-sketch flex flex-col gap-3 relative md:col-span-2">
        <h4 className="font-extrabold text-xs text-vintage-charcoal uppercase tracking-wider flex items-center gap-1.5 border-b-2 border-vintage-charcoal/10 pb-2">
          <Key className="w-4.5 h-4.5 text-vintage-rose" />
          Attacker Guessing Strategies
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-1">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-extrabold text-vintage-charcoal uppercase tracking-widest text-vintage-rose">
              1. Brute-Force Attacks
            </span>
            <p className="text-xxs text-vintage-charcoal/70 leading-normal font-medium">
              Attacker scripts test every possible character combination. This is highly effective against short passwords, regardless of symbol complexity. An 8-character password is broken in hours offline.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-extrabold text-vintage-charcoal uppercase tracking-widest text-vintage-terracotta">
              2. Dictionary & Substitution
            </span>
            <p className="text-xxs text-vintage-charcoal/70 leading-normal font-medium">
              Attackers feed pre-compiled files containing billions of leaked credentials and dictionary words into cracking tools. Common letter replacements (e.g. <code className="font-mono">o</code> → <code className="font-mono">0</code>) are mapped automatically.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-extrabold text-vintage-charcoal uppercase tracking-widest text-lavender-500">
              3. Credential Stuffing
            </span>
            <p className="text-xxs text-vintage-charcoal/70 leading-normal font-medium">
              When one website gets breached, attackers collect the email/password pairings and use automated scripts to try these exact matches across thousands of other sites (Google, banks, social networks).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
