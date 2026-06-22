import React, { useState } from 'react';
import { Copy, RefreshCw, Key, MessageSquare, Check } from 'lucide-react';
import { calculateEntropy, estimateCrackTime } from '../utils/entropy';

// Wordlist for passphrase generator
const WORDLIST = [
  'apple', 'banana', 'cherry', 'grape', 'orange', 'melon', 'peach', 'plum', 'berry', 'lemon',
  'bright', 'silent', 'rapid', 'golden', 'silver', 'shadow', 'summer', 'winter', 'spring', 'autumn',
  'river', 'forest', 'desert', 'valley', 'mountain', 'ocean', 'castle', 'tower', 'bridge', 'path',
  'dragon', 'phoenix', 'unicorn', 'griffin', 'falcon', 'eagle', 'panther', 'tiger', 'wolf', 'badger',
  'quantum', 'digital', 'cosmic', 'atomic', 'matrix', 'crystal', 'vector', 'vertex', 'spiral', 'orbit',
  'guitar', 'violin', 'trumpet', 'piano', 'flute', 'canvas', 'marble', 'granite', 'velvet', 'cotton',
  'safari', 'voyage', 'journey', 'odyssey', 'venture', 'summit', 'horizon', 'zenith', 'compass', 'anchor',
  'beacon', 'lantern', 'candle', 'pocket', 'jacket', 'helmet', 'shield', 'saber', 'quiver', 'scroll',
  'copper', 'bronze', 'nickel', 'cobalt', 'amber', 'jasper', 'quartz', 'opal', 'ruby', 'topaz'
];

export const PasswordGenerator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'password' | 'passphrase'>('password');
  const [generatedValue, setGeneratedValue] = useState('');
  const [copied, setCopied] = useState(false);

  // Password Options
  const [length, setLength] = useState(16);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(false);

  // Passphrase Options
  const [wordCount, setWordCount] = useState(4);
  const [separator, setSeparator] = useState('-');
  const [capitalizeWords, setCapitalizeWords] = useState(true);
  const [appendNumber, setAppendNumber] = useState(true);

  // Copy helper
  const handleCopy = () => {
    if (!generatedValue) return;
    navigator.clipboard.writeText(generatedValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Generate Password
  const generatePassword = () => {
    let charset = '';
    let lower = 'abcdefghijklmnopqrstuvwxyz';
    let upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let digits = '0123456789';
    let symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (excludeSimilar) {
      // Remove lookalikes: o, O, 0, i, I, l, L, 1, |, !
      lower = lower.replace(/[oil]/g, '');
      upper = upper.replace(/[OI]/g, '');
      digits = digits.replace(/[01]/g, '');
      symbols = symbols.replace(/[|!]/g, '');
    }

    if (includeLower) charset += lower;
    if (includeUpper) charset += upper;
    if (includeNumbers) charset += digits;
    if (includeSymbols) charset += symbols;

    if (charset.length === 0) {
      setGeneratedValue('Please select at least one character set.');
      return;
    }

    let password = '';
    // Ensure at least one from each selected set is included
    const requiredChars: string[] = [];
    if (includeLower) requiredChars.push(lower[Math.floor(Math.random() * lower.length)]);
    if (includeUpper) requiredChars.push(upper[Math.floor(Math.random() * upper.length)]);
    if (includeNumbers) requiredChars.push(digits[Math.floor(Math.random() * digits.length)]);
    if (includeSymbols) requiredChars.push(symbols[Math.floor(Math.random() * symbols.length)]);

    for (let i = password.length; i < length - requiredChars.length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }

    // Append required characters
    while (requiredChars.length > 0) {
      const char = requiredChars.pop()!;
      // Insert at a random position
      const pos = Math.floor(Math.random() * (password.length + 1));
      password = password.slice(0, pos) + char + password.slice(pos);
    }

    setGeneratedValue(password);
  };

  // Generate Passphrase
  const generatePassphrase = () => {
    const chosenWords: string[] = [];
    for (let i = 0; i < wordCount; i++) {
      const word = WORDLIST[Math.floor(Math.random() * WORDLIST.length)];
      chosenWords.push(capitalizeWords ? word.charAt(0).toUpperCase() + word.slice(1) : word);
    }

    let phrase = chosenWords.join(separator);
    
    if (appendNumber) {
      const randomNum = Math.floor(Math.random() * 99) + 1;
      phrase += separator + randomNum;
    }

    setGeneratedValue(phrase);
  };

  // Run initial generator
  React.useEffect(() => {
    if (activeTab === 'password') {
      generatePassword();
    } else {
      generatePassphrase();
    }
  }, [
    activeTab, length, includeUpper, includeLower, includeNumbers, includeSymbols, excludeSimilar,
    wordCount, separator, capitalizeWords, appendNumber
  ]);

  // Compute live strength of generated item
  const { entropy } = calculateEntropy(generatedValue);
  const crackTime = estimateCrackTime(entropy).offlineGpu;

  return (
    <div className="flex flex-col gap-6">
      {/* Selector Tabs */}
      <div className="flex border-2 border-vintage-charcoal rounded-xl overflow-hidden bg-cream-200 p-1.5 shadow-sketch">
        <button
          onClick={() => setActiveTab('password')}
          className={`flex-1 py-2 px-3 text-xs font-extrabold flex items-center justify-center gap-1.5 rounded-lg border-2 border-transparent transition-all duration-200 ${activeTab === 'password' ? 'bg-cream-50 border-vintage-charcoal text-vintage-charcoal shadow-sketch' : 'text-vintage-charcoal/60 hover:text-vintage-charcoal'}`}
        >
          <Key className="w-3.5 h-3.5" />
          Secure Password
        </button>
        <button
          onClick={() => setActiveTab('passphrase')}
          className={`flex-1 py-2 px-3 text-xs font-extrabold flex items-center justify-center gap-1.5 rounded-lg border-2 border-transparent transition-all duration-200 ${activeTab === 'passphrase' ? 'bg-cream-50 border-vintage-charcoal text-vintage-charcoal shadow-sketch' : 'text-vintage-charcoal/60 hover:text-vintage-charcoal'}`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Memorable Passphrase
        </button>
      </div>

      {/* Generator Result Card */}
      <div className="border-2 border-vintage-charcoal rounded-xl p-4 bg-cream-50 flex flex-col gap-3 relative shadow-sketch-lavender">
        <div className="absolute inset-0 bg-sketch-shade-lavender opacity-10 pointer-events-none" />

        <div className="flex items-center justify-between border-2 border-vintage-charcoal rounded-lg p-3 bg-cream-100/50 shadow-sketch relative z-10">
          <span className="text-sm font-extrabold text-vintage-charcoal font-mono select-all overflow-hidden text-ellipsis whitespace-nowrap max-w-[80%]">
            {generatedValue}
          </span>

          <div className="flex gap-1.5">
            <button
              onClick={handleCopy}
              title="Copy to clipboard"
              className="p-2 border-2 border-vintage-charcoal rounded bg-cream-50 hover:bg-lavender-100 hover:shadow-sketch active:translate-y-0.5 active:shadow-none transition-all duration-150"
            >
              {copied ? <Check className="w-4 h-4 text-vintage-sage" /> : <Copy className="w-4 h-4 text-vintage-charcoal" />}
            </button>
            <button
              onClick={activeTab === 'password' ? generatePassword : generatePassphrase}
              title="Regenerate"
              className="p-2 border-2 border-vintage-charcoal rounded bg-cream-50 hover:bg-lavender-100 hover:shadow-sketch active:translate-y-0.5 active:shadow-none transition-all duration-150"
            >
              <RefreshCw className="w-4 h-4 text-vintage-charcoal" />
            </button>
          </div>
        </div>

        {/* Live Strength Summary */}
        <div className="flex justify-between items-center px-1">
          <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest">
            Estimated Strength
          </span>
          <div className="flex gap-2 text-[10px] font-extrabold text-vintage-charcoal">
            <span>Entropy: <strong className="text-lavender-600 font-mono">{entropy} bits</strong></span>
            <span>•</span>
            <span>Cracked in: <strong className="text-vintage-sage">{crackTime}</strong></span>
          </div>
        </div>
      </div>

      {/* Generator Controls */}
      <div className="border-2 border-vintage-charcoal rounded-xl p-5 bg-cream-50 shadow-sketch">
        {activeTab === 'password' ? (
          /* Password Generator Form */
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs font-bold text-vintage-charcoal">
                <span>Password Length</span>
                <span className="font-extrabold bg-cream-200 border border-vintage-charcoal px-2 py-0.5 rounded font-mono">
                  {length} characters
                </span>
              </div>
              <input
                type="range"
                min="6"
                max="64"
                value={length}
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full accent-lavender-500 cursor-pointer h-2 border-2 border-vintage-charcoal rounded-full bg-cream-200"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-2">
              <label className="flex items-center gap-2 cursor-pointer p-2 border-2 border-vintage-charcoal rounded-lg bg-cream-100 hover:bg-cream-200 transition-colors">
                <input
                  type="checkbox"
                  checked={includeUpper}
                  onChange={(e) => setIncludeUpper(e.target.checked)}
                  className="accent-lavender-500 w-4 h-4 cursor-pointer"
                />
                <span className="text-xs font-extrabold text-vintage-charcoal">Uppercase (A-Z)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer p-2 border-2 border-vintage-charcoal rounded-lg bg-cream-100 hover:bg-cream-200 transition-colors">
                <input
                  type="checkbox"
                  checked={includeLower}
                  onChange={(e) => setIncludeLower(e.target.checked)}
                  className="accent-lavender-500 w-4 h-4 cursor-pointer"
                />
                <span className="text-xs font-extrabold text-vintage-charcoal">Lowercase (a-z)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer p-2 border-2 border-vintage-charcoal rounded-lg bg-cream-100 hover:bg-cream-200 transition-colors">
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                  className="accent-lavender-500 w-4 h-4 cursor-pointer"
                />
                <span className="text-xs font-extrabold text-vintage-charcoal">Numbers (0-9)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer p-2 border-2 border-vintage-charcoal rounded-lg bg-cream-100 hover:bg-cream-200 transition-colors">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="accent-lavender-500 w-4 h-4 cursor-pointer"
                />
                <span className="text-xs font-extrabold text-vintage-charcoal">Symbols (!@#$)</span>
              </label>
            </div>

            <label className="flex items-center gap-2 cursor-pointer p-2.5 border-2 border-vintage-charcoal border-dashed rounded-lg bg-cream-100 hover:bg-cream-200 mt-1">
              <input
                type="checkbox"
                checked={excludeSimilar}
                onChange={(e) => setExcludeSimilar(e.target.checked)}
                className="accent-lavender-500 w-4 h-4 cursor-pointer"
              />
              <span className="text-xs font-extrabold text-vintage-charcoal">
                Exclude Lookalike Characters (e.g. 0/O, 1/I/l, |)
              </span>
            </label>
          </div>
        ) : (
          /* Passphrase Generator Form */
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-xs font-bold text-vintage-charcoal">
                <span>Number of Words</span>
                <span className="font-extrabold bg-cream-200 border border-vintage-charcoal px-2 py-0.5 rounded font-mono">
                  {wordCount} words
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="8"
                value={wordCount}
                onChange={(e) => setWordCount(parseInt(e.target.value))}
                className="w-full accent-lavender-500 cursor-pointer h-2 border-2 border-vintage-charcoal rounded-full bg-cream-200"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-vintage-charcoal">Word Separator</span>
              <div className="grid grid-cols-4 gap-2">
                {['-', '_', '.', ' '].map((char) => (
                  <button
                    key={char}
                    onClick={() => setSeparator(char)}
                    className={`py-1.5 border-2 border-vintage-charcoal text-xs font-extrabold rounded-lg ${separator === char ? 'bg-lavender-300 text-vintage-charcoal shadow-sketch' : 'bg-cream-100 hover:bg-cream-200 text-vintage-charcoal/80'}`}
                  >
                    {char === ' ' ? 'Space' : char}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-1">
              <label className="flex items-center gap-2 cursor-pointer p-2 border-2 border-vintage-charcoal rounded-lg bg-cream-100 hover:bg-cream-200 transition-colors">
                <input
                  type="checkbox"
                  checked={capitalizeWords}
                  onChange={(e) => setCapitalizeWords(e.target.checked)}
                  className="accent-lavender-500 w-4 h-4 cursor-pointer"
                />
                <span className="text-xs font-extrabold text-vintage-charcoal">Capitalize Words</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer p-2 border-2 border-vintage-charcoal rounded-lg bg-cream-100 hover:bg-cream-200 transition-colors">
                <input
                  type="checkbox"
                  checked={appendNumber}
                  onChange={(e) => setAppendNumber(e.target.checked)}
                  className="accent-lavender-500 w-4 h-4 cursor-pointer"
                />
                <span className="text-xs font-extrabold text-vintage-charcoal">Append Random Digit</span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
