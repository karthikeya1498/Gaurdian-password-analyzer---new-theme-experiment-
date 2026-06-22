import React, { useState } from 'react';
import { Eye, EyeOff, X, Copy, Check } from 'lucide-react';

interface PasswordInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  value,
  onChange,
  placeholder = 'Type your password here...'
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleVisibility = () => setShowPassword(!showPassword);
  
  const handleClear = () => onChange('');

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="w-full flex flex-col gap-1.5">
      <div className="relative flex items-center">
        {/* Main Password Input */}
        <input
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Password entry for strength analysis"
          id="main-password-input-field"
          className="w-full pl-4 pr-24 py-3.5 text-base md:text-lg font-bold font-mono tracking-wide input-sketch shadow-sketch-lavender transition-all duration-300"
        />

        {/* Buttons Panel */}
        <div className="absolute right-3 flex items-center gap-1.5">
          {value && (
            <>
              {/* Copy */}
              <button
                type="button"
                onClick={handleCopy}
                title="Copy Password"
                className="p-1.5 border border-vintage-charcoal rounded bg-cream-50 hover:bg-cream-200 transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-vintage-sage" />
                ) : (
                  <Copy className="w-4 h-4 text-vintage-charcoal/70" />
                )}
              </button>

              {/* Clear */}
              <button
                type="button"
                onClick={handleClear}
                title="Clear input"
                className="p-1.5 border border-vintage-charcoal rounded bg-cream-50 hover:bg-vintage-rose/20 transition-colors"
              >
                <X className="w-4 h-4 text-vintage-charcoal/70 hover:text-vintage-rose" />
              </button>
            </>
          )}

          {/* Visibility Toggle */}
          <button
            type="button"
            onClick={toggleVisibility}
            title={showPassword ? 'Hide Password' : 'Show Password'}
            className="p-1.5 border border-vintage-charcoal rounded bg-cream-50 hover:bg-cream-200 transition-colors"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4 text-vintage-charcoal/70" />
            ) : (
              <Eye className="w-4 h-4 text-vintage-charcoal/70" />
            )}
          </button>
        </div>
      </div>
      
      {/* Length counter */}
      <div className="flex justify-between items-center px-1">
        <span className="text-[10px] font-extrabold text-vintage-charcoal/50 uppercase tracking-widest">
          Input Analysis
        </span>
        <span className="text-[10px] font-extrabold text-vintage-charcoal/60 font-mono">
          {value.length} {value.length === 1 ? 'character' : 'characters'}
        </span>
      </div>
    </div>
  );
};
