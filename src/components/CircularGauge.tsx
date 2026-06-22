import React from 'react';

interface CircularGaugeProps {
  score: number;
  label: 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
}

export const CircularGauge: React.FC<CircularGaugeProps> = ({ score, label }) => {
  // SVG Parameters
  const radius = 70;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Determine colors based on label
  const getColor = () => {
    switch (label) {
      case 'Weak':
        return { text: 'text-vintage-rose', stroke: '#E8AEB7', bg: 'bg-vintage-rose/10' };
      case 'Medium':
        return { text: 'text-vintage-terracotta', stroke: '#D4A373', bg: 'bg-vintage-terracotta/10' };
      case 'Strong':
        return { text: 'text-vintage-sage', stroke: '#B5C4B1', bg: 'bg-vintage-sage/10' };
      case 'Very Strong':
        return { text: 'text-lavender-400', stroke: '#B8A4C9', bg: 'bg-lavender-400/10' };
      default:
        return { text: 'text-vintage-charcoal', stroke: '#2A2A2A', bg: 'bg-cream-200' };
    }
  };

  const colors = getColor();

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* Sketchy double-line SVG Gauge */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
          {/* Background circle 1 (inner) */}
          <circle
            cx="70"
            cy="70"
            r={normalizedRadius}
            fill="transparent"
            stroke="#2A2A2A"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="opacity-20"
          />
          {/* Background circle 2 (outer - slightly offset for hand-drawn look) */}
          <circle
            cx="70.5"
            cy="69.5"
            r={normalizedRadius + 2}
            fill="transparent"
            stroke="#2A2A2A"
            strokeWidth="1"
            className="opacity-15"
          />

          {/* Active progress path (underlay shadow) */}
          {score > 0 && (
            <circle
              cx="70"
              cy="70"
              r={normalizedRadius}
              fill="transparent"
              stroke={colors.stroke}
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference} ${circumference}`}
              style={{ strokeDashoffset }}
              strokeLinecap="round"
              className="opacity-30 transition-all duration-500 ease-out"
            />
          )}

          {/* Active progress path (main sketchy line) */}
          {score > 0 && (
            <circle
              cx="69.5"
              cy="70.5"
              r={normalizedRadius}
              fill="transparent"
              stroke={colors.stroke}
              strokeWidth={strokeWidth - 2}
              strokeDasharray={`${circumference} ${circumference}`}
              style={{ strokeDashoffset }}
              strokeLinecap="round"
              className="transition-all duration-500 ease-out"
            />
          )}

          {/* Sketchy outer border line */}
          <circle
            cx="70"
            cy="70"
            r="66"
            fill="transparent"
            stroke="#2A2A2A"
            strokeWidth="1.5"
            className="opacity-40"
            strokeDasharray="140 3 5 2 20 5 150 10"
          />
        </svg>

        {/* Center Text */}
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-vintage-charcoal font-sans">
            {score}
          </span>
          <span className="text-xs text-vintage-charcoal/60 uppercase tracking-widest font-semibold">
            Score
          </span>
        </div>
      </div>

      {/* Under-gauge badge */}
      <div className="mt-4 flex items-center justify-center">
        <span className={`px-4 py-1 text-sm font-extrabold border-2 border-vintage-charcoal rounded-full bg-cream-50 shadow-sketch ${colors.text}`}>
          {label}
        </span>
      </div>
    </div>
  );
};
