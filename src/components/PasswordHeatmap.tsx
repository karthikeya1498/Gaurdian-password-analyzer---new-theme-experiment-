import React from 'react';
import { detectKeyboardWalks } from '../utils/keyboardWalk';
import { getNormalizedVariations } from '../utils/mutations';
import { checkDictionaryMatches } from '../utils/dictionary';

interface PasswordHeatmapProps {
  password: string;
}

interface CharHeatmapStatus {
  char: string;
  index: number;
  type: 'keyboard' | 'dictionary' | 'repeat' | 'strong' | 'normal';
  reason: string;
}

export const PasswordHeatmap: React.FC<PasswordHeatmapProps> = ({ password }) => {
  if (!password) return null;

  const len = password.length;
  const statuses: CharHeatmapStatus[] = Array.from(password).map((char, index) => {
    // Default values
    let type: 'keyboard' | 'dictionary' | 'repeat' | 'strong' | 'normal' = 'normal';
    let reason = 'Standard character';

    // Character classification
    const isUpper = /[A-Z]/.test(char);
    const isNum = /[0-9]/.test(char);
    const isSpecial = /[^A-Za-z0-9]/.test(char);
    if (isUpper || isNum || isSpecial) {
      type = 'strong';
      reason = isUpper ? 'Uppercase bonus' : isNum ? 'Numeric complexity' : 'Special character complexity';
    }

    return { char, index, type, reason };
  });

  // 1. Detect Keyboard Walks
  const keyboardWalks = detectKeyboardWalks(password);
  for (const walk of keyboardWalks) {
    for (let i = 0; i < walk.length; i++) {
      const idx = walk.startIndex + i;
      if (idx < len) {
        statuses[idx].type = 'keyboard';
        statuses[idx].reason = `Keyboard walk sequence ("${walk.pattern}")`;
      }
    }
  }

  // 2. Detect Repeated characters (length >= 3)
  for (let i = 0; i < len; i++) {
    const char = password[i];
    if (i <= len - 3 && password[i + 1] === char && password[i + 2] === char) {
      statuses[i].type = 'repeat';
      statuses[i].reason = `Repeated character run ("${char}${char}${char}")`;
      statuses[i + 1].type = 'repeat';
      statuses[i + 1].reason = `Repeated character run ("${char}${char}${char}")`;
      statuses[i + 2].type = 'repeat';
      statuses[i + 2].reason = `Repeated character run ("${char}${char}${char}")`;
    }
  }

  // 3. Detect Dictionary Words (normalized check)
  const normalizedVars = getNormalizedVariations(password);
  const dictMatch = checkDictionaryMatches(normalizedVars);
  if (dictMatch) {
    // Find where the match resides in the password (or lowercase password)
    const lowerPass = password.toLowerCase();
    const matchIdx = lowerPass.indexOf(dictMatch.toLowerCase());
    if (matchIdx !== -1) {
      for (let i = 0; i < dictMatch.length; i++) {
        const idx = matchIdx + i;
        if (idx < len) {
          // Dictionary matches take highest priority (red flag)
          statuses[idx].type = 'dictionary';
          statuses[idx].reason = `Part of common dictionary pattern ("${dictMatch}")`;
        }
      }
    }
  }

  // Styles based on status type
  const getStatusStyles = (type: CharHeatmapStatus['type']) => {
    switch (type) {
      case 'dictionary':
        return {
          bg: 'bg-vintage-rose text-vintage-charcoal border-vintage-charcoal',
          barBg: 'bg-vintage-rose',
          label: 'Critical Weakness'
        };
      case 'keyboard':
        return {
          bg: 'bg-vintage-rose text-vintage-charcoal border-vintage-charcoal',
          barBg: 'bg-vintage-rose',
          label: 'Pattern Weakness'
        };
      case 'repeat':
        return {
          bg: 'bg-vintage-terracotta/80 text-vintage-charcoal border-vintage-charcoal',
          barBg: 'bg-vintage-terracotta',
          label: 'Repeated Pattern'
        };
      case 'strong':
        return {
          bg: 'bg-vintage-sage text-vintage-charcoal border-vintage-charcoal',
          barBg: 'bg-vintage-sage',
          label: 'Complexity Node'
        };
      case 'normal':
      default:
        return {
          bg: 'bg-lavender-200 text-vintage-charcoal border-vintage-charcoal',
          barBg: 'bg-lavender-300',
          label: 'Standard Entropy'
        };
    }
  };

  return (
    <div className="w-full mt-4 flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold text-vintage-charcoal/70 uppercase tracking-wider">
          Password Heatmap Analysis
        </span>
        <span className="text-xxs text-vintage-charcoal/50">
          Hover characters to inspect vulnerability
        </span>
      </div>

      {/* Visual Spectrum Bar */}
      <div className="w-full h-3 border-2 border-vintage-charcoal rounded-full overflow-hidden flex bg-cream-200">
        {statuses.map((status, idx) => {
          const styles = getStatusStyles(status.type);
          return (
            <div
              key={idx}
              className={`${styles.barBg} h-full transition-all duration-300`}
              style={{ width: `${100 / len}%` }}
              title={`${status.char}: ${status.reason}`}
            />
          );
        })}
      </div>

      {/* Character Tiles */}
      <div className="flex flex-wrap gap-1.5 mt-2 justify-center py-2 px-3 border border-dashed border-vintage-charcoal/30 rounded-lg bg-cream-100/40">
        {statuses.map((status, idx) => {
          const styles = getStatusStyles(status.type);
          return (
            <div
              key={idx}
              className={`group relative flex items-center justify-center w-8 h-9 text-base font-extrabold border-2 rounded shadow-sketch-lavender transition-all duration-200 cursor-help ${styles.bg} hover:-translate-y-1 hover:shadow-sketch`}
            >
              {/* Display character */}
              {status.char}

              {/* Tooltip */}
              <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-start p-2.5 bg-vintage-charcoal text-cream-50 text-xxs rounded-lg shadow-sketch-lavender w-48 z-30 border border-cream-300">
                <span className="font-bold text-lavender-200 uppercase tracking-widest text-[9px] mb-0.5">
                  {styles.label}
                </span>
                <span className="font-medium text-cream-100 leading-normal">
                  {status.reason}
                </span>
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-vintage-charcoal" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
