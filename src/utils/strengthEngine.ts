import { calculateEntropy, estimateCrackTime } from './entropy';
import { detectKeyboardWalks } from './keyboardWalk';
import { checkDictionaryMatches } from './dictionary';
import { getNormalizedVariations } from './mutations';

export interface PolicyCompliance {
  name: string;
  passed: boolean;
  rules: {
    label: string;
    passed: boolean;
  }[];
}

export interface StrengthAnalysis {
  score: number;             // 0-100
  label: 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
  entropy: number;
  poolSize: number;
  crackTime: string;         // Offline GPU guess time
  deductions: {
    reason: string;
    value: number;
  }[];
  checks: {
    hasUppercase: boolean;
    hasLowercase: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
    isLongEnough: boolean;
    noKeyboardWalks: boolean;
    noDictionaryWords: boolean;
    noRepeats: boolean;
  };
  advisorText: string;
  policies: PolicyCompliance[];
}

export function analyzePassword(password: string, personalInfo: string[] = []): StrengthAnalysis {
  if (!password) {
    return {
      score: 0,
      label: 'Weak',
      entropy: 0,
      poolSize: 0,
      crackTime: 'Instantly',
      deductions: [],
      checks: {
        hasUppercase: false,
        hasLowercase: false,
        hasNumber: false,
        hasSpecial: false,
        isLongEnough: false,
        noKeyboardWalks: true,
        noDictionaryWords: true,
        noRepeats: true
      },
      advisorText: 'Please enter a password to analyze.',
      policies: []
    };
  }

  const length = password.length;
  const { entropy, poolSize } = calculateEntropy(password);
  const crackEstimates = estimateCrackTime(entropy);
  
  // Character flags
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isLongEnough = length >= 8;

  // Pattern checks
  const keyboardWalks = detectKeyboardWalks(password);
  const normalizedVars = getNormalizedVariations(password);
  const dictionaryMatch = checkDictionaryMatches(normalizedVars);
  
  // Check repeated characters (e.g. "aaa")
  const repeatRegex = /(.)\1\1/;
  const hasRepeatedChars = repeatRegex.test(password);

  // Check personal info matches
  let personalMatch = false;
  for (const info of personalInfo) {
    if (info && info.length >= 3) {
      const infoLower = info.toLowerCase();
      if (password.toLowerCase().includes(infoLower)) {
        personalMatch = true;
        break;
      }
    }
  }

  // Deductions & Scoring calculation
  let score = 0;
  const deductions: { reason: string; value: number }[] = [];

  // Base points for length
  score += Math.min(45, length * 3.5);

  // Points for character diversity
  if (hasLowercase) score += 10;
  if (hasUppercase) score += 10;
  if (hasNumber) score += 10;
  if (hasSpecial) score += 15;
  if (length >= 12) score += 10; // Extra length bonus

  // Deductions
  if (length < 6) {
    deductions.push({ reason: 'Length is critically short (< 6 characters)', value: 25 });
    score -= 25;
  } else if (length < 8) {
    deductions.push({ reason: 'Length is sub-optimal (< 8 characters)', value: 10 });
    score -= 10;
  }

  if (keyboardWalks.length > 0) {
    const penalty = Math.min(20, keyboardWalks.length * 10);
    deductions.push({ reason: `Keyboard sequence detected (${keyboardWalks.map(w => w.pattern).join(', ')})`, value: penalty });
    score -= penalty;
  }

  if (dictionaryMatch) {
    deductions.push({ reason: `Dictionary word or common password sequence ('${dictionaryMatch}')`, value: 25 });
    score -= 25;
  }

  if (hasRepeatedChars) {
    deductions.push({ reason: 'Repeated character sequences (e.g. "aaa")', value: 10 });
    score -= 10;
  }

  if (personalMatch) {
    deductions.push({ reason: 'Contains personal/identifying information', value: 20 });
    score -= 20;
  }

  // Predictable suffixes (like a 4 digit year 1900-2030 or 123)
  if (/\b(19\d\d|20\d\d)\b/.test(password) || password.endsWith('123') || password.endsWith('!')) {
    if (length > 4) {
      deductions.push({ reason: 'Predictable suffix pattern (common year or trailing numbers/symbols)', value: 5 });
      score -= 5;
    }
  }

  // Bind score between 0 and 100
  score = Math.max(0, Math.min(100, Math.round(score)));

  // Labels
  let label: 'Weak' | 'Medium' | 'Strong' | 'Very Strong' = 'Weak';
  if (score > 80) label = 'Very Strong';
  else if (score > 55) label = 'Strong';
  else if (score > 25) label = 'Medium';

  // AI Security Advisor Narrative Generation
  let advisorText = '';
  const timeText = crackEstimates.offlineGpu;
  
  if (score < 30) {
    advisorText = `Attackers could crack this password ${timeText === 'Instantly' ? 'instantly' : `in approximately ${timeText}`} using standard automated guessing engines. `;
    if (length < 6) {
      advisorText += 'It is extremely short, meaning a brute-force script can test every possible combination in seconds. ';
    }
    if (dictionaryMatch) {
      advisorText += `It contains the common word/pattern "${dictionaryMatch}". Hackers use specialized dictionaries to check words first, rendering substitutions like "0" for "o" ineffective. `;
    }
    if (keyboardWalks.length > 0) {
      advisorText += 'The keyboard sequence layout simplifies attacker guesses significantly. ';
    }
    advisorText += 'We highly recommend creating a longer, randomized passphrase.';
  } else if (score < 60) {
    advisorText = `An offline GPU cracking cluster could crack this password in about ${timeText}. `;
    if (length < 10) {
      advisorText += 'While you have some character variety, its length is too short to withstand high-speed modern brute forcing. ';
    }
    if (dictionaryMatch || keyboardWalks.length > 0) {
      advisorText += 'The presence of dictionary bases or keyboard sequences degrades its complexity. ';
    } else {
      advisorText += 'Consider adding more length or blending uppercase letters and symbols in unpredictable positions. ';
    }
  } else if (score < 85) {
    advisorText = `This is a robust password. An attacker would require approximately ${timeText} to crack this offline. `;
    advisorText += 'It has healthy entropy and good length. To make it enterprise-grade, consider extending its length or converting it to a multi-word passphrase.';
  } else {
    advisorText = `Excellent security! Your password has high entropy and would take ${timeText} to crack under heavy GPU clusters. `;
    advisorText += 'It is compliant with top-tier security standards and free from common pattern vulnerabilities.';
  }

  // Policy Checker compliance
  const policies: PolicyCompliance[] = [
    {
      name: 'Standard Web Policy',
      passed: length >= 8 && hasLowercase && hasUppercase && (hasNumber || hasSpecial),
      rules: [
        { label: 'At least 8 characters long', passed: length >= 8 },
        { label: 'Mix of upper and lowercase', passed: hasLowercase && hasUppercase },
        { label: 'Contains a number or symbol', passed: hasNumber || hasSpecial }
      ]
    },
    {
      name: 'Google-Tier Policy',
      passed: length >= 12 && hasLowercase && hasUppercase && hasNumber && hasSpecial && keyboardWalks.length === 0 && !hasRepeatedChars,
      rules: [
        { label: 'At least 12 characters long', passed: length >= 12 },
        { label: 'Mix of upper, lower, numbers, and symbols', passed: hasLowercase && hasUppercase && hasNumber && hasSpecial },
        { label: 'No keyboard walks/sequences', passed: keyboardWalks.length === 0 },
        { label: 'No repeated characters (e.g., "aaa")', passed: !hasRepeatedChars }
      ]
    },
    {
      name: 'Enterprise Custom Policy',
      passed: length >= 16 && (Number(hasLowercase) + Number(hasUppercase) + Number(hasNumber) + Number(hasSpecial) >= 3) && !dictionaryMatch && !personalMatch,
      rules: [
        { label: 'At least 16 characters long', passed: length >= 16 },
        { label: 'Includes at least 3 character types', passed: (Number(hasLowercase) + Number(hasUppercase) + Number(hasNumber) + Number(hasSpecial) >= 3) },
        { label: 'No common dictionary words', passed: !dictionaryMatch },
        { label: 'No personal information matches', passed: !personalMatch }
      ]
    }
  ];

  return {
    score,
    label,
    entropy,
    poolSize,
    crackTime: timeText,
    deductions,
    checks: {
      hasUppercase,
      hasLowercase,
      hasNumber,
      hasSpecial,
      isLongEnough,
      noKeyboardWalks: keyboardWalks.length === 0,
      noDictionaryWords: !dictionaryMatch,
      noRepeats: !hasRepeatedChars
    },
    advisorText,
    policies
  };
}
