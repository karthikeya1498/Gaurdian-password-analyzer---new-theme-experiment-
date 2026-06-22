import React, { useState, useRef } from 'react';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  sketchType?: 1 | 2 | 3;
}

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = '',
  sketchType = 1
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Subtle tilt: max 4 degrees of rotation
    const rotateX = ((y - centerY) / centerY) * 4;
    const rotateY = -((x - centerX) / centerX) * 4;
    
    // Dynamic shadow offsets: track cursor position
    const shadowX = ((x - centerX) / centerX) * 8;
    const shadowY = ((y - centerY) / centerY) * 8;

    // Blend shadow color from charcoal (#2A2A2A) to vintage lavender (#B8A4C9)
    // based on distance from the center
    const distanceFromCenter = Math.sqrt(
      Math.pow((x - centerX) / centerX, 2) + Math.pow((y - centerY) / centerY, 2)
    );
    const blendFactor = Math.min(1, distanceFromCenter);
    
    // Interpolate colors: charcoal (42, 42, 42) -> lavender (184, 164, 201)
    const r = Math.round(42 + (184 - 42) * blendFactor);
    const g = Math.round(42 + (164 - 42) * blendFactor);
    const b = Math.round(42 + (201 - 42) * blendFactor);
    const shadowColor = `rgb(${r}, ${g}, ${b})`;

    setStyle({
      transform: `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`,
      boxShadow: `${shadowX}px ${shadowY}px 0px 0px ${shadowColor}`,
      transition: 'transform 0.05s ease-out, box-shadow 0.05s ease-out'
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(600px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      boxShadow: '3px 3px 0px 0px #2A2A2A',
      transition: 'transform 0.3s ease-out, box-shadow 0.3s ease-out'
    });
  };

  const borderClass = 
    sketchType === 1 ? 'border-sketch-1' :
    sketchType === 2 ? 'border-sketch-2' : 'border-sketch-3';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`bg-cream-50 ${borderClass} p-6 interactive-card relative overflow-hidden transition-all duration-300 ${className}`}
    >
      {/* Muted sketch grid or background lines if desired */}
      <div className="absolute inset-0 bg-sketch-shade pointer-events-none opacity-20" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
