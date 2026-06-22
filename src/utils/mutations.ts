const SUBSTITUTIONS: Record<string, string[]> = {
  'a': ['@', '4'],
  'A': ['@', '4'],
  'e': ['3'],
  'E': ['3'],
  'i': ['1', '!'],
  'I': ['1', '!'],
  'o': ['0'],
  'O': ['0'],
  's': ['$', '5'],
  'S': ['$', '5'],
  't': ['7', '+'],
  'T': ['7', '+'],
  'g': ['9'],
  'b': ['8'],
  'B': ['8']
};

export function generateMutations(password: string): string[] {
  if (!password || password.trim().length === 0) return [];
  
  const mutations: Set<string> = new Set();
  const lower = password.toLowerCase();
  
  // 1. Lowercase variation
  if (lower !== password) {
    mutations.add(lower);
  }
  
  // 2. Capitalized variations
  const capitalized = password.charAt(0).toUpperCase() + password.slice(1);
  if (capitalized !== password) {
    mutations.add(capitalized);
  }
  
  // 3. Substitution (l33t speak)
  let leet1 = '';
  for (let i = 0; i < password.length; i++) {
    const char = password[i];
    const subs = SUBSTITUTIONS[char];
    leet1 += subs ? subs[0] : char;
  }
  if (leet1 !== password) {
    mutations.add(leet1);
  }
  
  // 4. Combined case and sub
  let leet2 = '';
  for (let i = 0; i < lower.length; i++) {
    const char = lower[i];
    const subs = SUBSTITUTIONS[char];
    leet2 += subs ? subs[0] : char;
  }
  if (leet2 !== password && leet2 !== leet1) {
    mutations.add(leet2);
  }

  // 5. Appending common digits/symbols
  if (password.length < 20) {
    mutations.add(password + '1');
    mutations.add(password + '!');
    mutations.add(password + '123');
    
    // Add current year
    const currentYear = new Date().getFullYear().toString();
    mutations.add(password + currentYear);
  }

  // Filter out the original password and return up to 5 unique mutations
  mutations.delete(password);
  return Array.from(mutations).slice(0, 5);
}

// Convert a password back to its normalized forms for dictionary checking
export function getNormalizedVariations(password: string): string[] {
  const variations: Set<string> = new Set();
  variations.add(password);
  variations.add(password.toLowerCase());

  // Reverse typical substitutions
  // Create a reversed mapping
  const reverseMap: Record<string, string> = {
    '@': 'a', '4': 'a',
    '3': 'e',
    '1': 'i', '!': 'i',
    '0': 'o',
    '$': 's', '5': 's',
    '7': 't', '+': 't',
    '9': 'g',
    '8': 'b'
  };

  let normalized = '';
  for (let i = 0; i < password.length; i++) {
    const char = password[i];
    normalized += reverseMap[char] || char.toLowerCase();
  }
  variations.add(normalized);

  // Strip trailing common digits and years
  const stripped = normalized.replace(/\d+$/, '').replace(/[!@#$%^&*()_+=\-[\]{};':",./<>?|\\`~]+$/, '');
  if (stripped.length >= 3) {
    variations.add(stripped);
  }

  return Array.from(variations);
}
