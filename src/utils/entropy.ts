export interface CrackTimeEstimates {
  onlineThrottled: string;    // 100 guesses/sec (e.g. rate-limited web login)
  onlineUnthrottled: string;  // 100k guesses/sec (e.g. standard login API)
  offlineGpu: string;         // 10B guesses/sec (e.g. cracked offline database hash)
  rawGpuSeconds: number;
}

export function calculateEntropy(password: string): {
  entropy: number;
  poolSize: number;
  poolDescription: string;
} {
  if (!password) {
    return { entropy: 0, poolSize: 0, poolDescription: 'Empty' };
  }

  let hasLower = false;
  let hasUpper = false;
  let hasNumber = false;
  let hasSymbols = false;
  let hasExtended = false;

  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    if (char >= 97 && char <= 122) hasLower = true;
    else if (char >= 65 && char <= 90) hasUpper = true;
    else if (char >= 48 && char <= 57) hasNumber = true;
    else if (char <= 127) hasSymbols = true;
    else hasExtended = true;
  }

  let poolSize = 0;
  const descriptions: string[] = [];

  if (hasLower) { poolSize += 26; descriptions.push('Lowercase (a-z)'); }
  if (hasUpper) { poolSize += 26; descriptions.push('Uppercase (A-Z)'); }
  if (hasNumber) { poolSize += 10; descriptions.push('Numbers (0-9)'); }
  if (hasSymbols) { poolSize += 33; descriptions.push('Special characters'); }
  if (hasExtended) { poolSize += 100; descriptions.push('Extended ASCII/Unicode'); }

  if (poolSize === 0) poolSize = 1; // Fallback

  const entropy = password.length * Math.log2(poolSize);

  return {
    entropy: Math.round(entropy * 100) / 100,
    poolSize,
    poolDescription: descriptions.join(', ')
  };
}

export function formatTime(seconds: number): string {
  if (seconds < 1) return 'Instantly';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} minutes`;
  
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hours`;
  
  const days = hours / 24;
  if (days < 30) return `${Math.round(days)} days`;
  
  const months = days / 30;
  if (months < 12) return `${Math.round(months)} months`;
  
  const years = days / 365;
  if (years < 100) return `${Math.round(years)} years`;
  if (years < 1000) return `${Math.round(years / 10) * 10} years`;
  if (years < 1000000) return `${Math.round(years / 1000)}k years`;
  
  return 'Centuries';
}

export function estimateCrackTime(entropy: number): CrackTimeEstimates {
  // Total guesses represented by entropy
  const totalGuesses = Math.pow(2, entropy);

  // Average guesses needed to crack is 50% of total keyspace
  const averageGuesses = totalGuesses / 2;

  // Speeds (guesses per second)
  const speedThrottled = 100;       // Rate-limited online
  const speedUnthrottled = 100000;  // Standard API online
  const speedGpu = 10000000000;     // Fast offline GPU hash cracking (10 GH/s)

  return {
    onlineThrottled: formatTime(averageGuesses / speedThrottled),
    onlineUnthrottled: formatTime(averageGuesses / speedUnthrottled),
    offlineGpu: formatTime(averageGuesses / speedGpu),
    rawGpuSeconds: averageGuesses / speedGpu
  };
}
