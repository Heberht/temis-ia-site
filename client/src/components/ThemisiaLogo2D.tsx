interface ThemisiaLogo2DProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function ThemisiaLogo2D({ size = "md", className = "" }: ThemisiaLogo2DProps) {
  const sizes = {
    sm: { svg: 80, text: 14, subtext: 10 },
    md: { svg: 120, text: 24, subtext: 14 },
    lg: { svg: 200, text: 40, subtext: 20 },
  };

  const { svg: svgSize, text: textSize, subtext: subtextSize } = sizes[size];

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      {/* SVG Logo with Scale and Balance */}
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Background circle */}
        <circle cx="100" cy="100" r="95" fill="none" stroke="#3b82f6" strokeWidth="2" opacity="0.3" />

        {/* Scale/Balance */}
        {/* Center pole */}
        <rect x="95" y="60" width="10" height="90" fill="#d4af37" rx="2" />

        {/* Top triangle of scale */}
        <polygon points="100,50 85,65 115,65" fill="#d4af37" />

        {/* Left arm */}
        <line x1="100" y1="65" x2="50" y2="65" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />

        {/* Right arm */}
        <line x1="100" y1="65" x2="150" y2="65" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" />

        {/* Left pan */}
        <rect x="35" y="65" width="30" height="20" fill="#d4af37" rx="2" />
        <path d="M 40 85 Q 40 95 50 95 Q 60 95 60 85" fill="none" stroke="#d4af37" strokeWidth="2" />

        {/* Right pan */}
        <rect x="135" y="65" width="30" height="20" fill="#d4af37" rx="2" />
        <path d="M 140 85 Q 140 95 150 95 Q 160 95 160 85" fill="none" stroke="#d4af37" strokeWidth="2" />

        {/* Left scale decoration (circuit pattern) */}
        <circle cx="50" cy="75" r="3" fill="#06b6d4" />
        <line x1="50" y1="75" x2="50" y2="90" stroke="#06b6d4" strokeWidth="1" opacity="0.6" />
        <circle cx="45" cy="90" r="2" fill="#06b6d4" />
        <circle cx="55" cy="90" r="2" fill="#06b6d4" />

        {/* Right scale decoration (circuit pattern) */}
        <circle cx="150" cy="75" r="3" fill="#10b981" />
        <line x1="150" y1="75" x2="150" y2="90" stroke="#10b981" strokeWidth="1" opacity="0.6" />
        <circle cx="145" cy="90" r="2" fill="#10b981" />
        <circle cx="155" cy="90" r="2" fill="#10b981" />

        {/* Decorative lines (tech aesthetic) */}
        <line x1="30" y1="120" x2="70" y2="120" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />
        <line x1="130" y1="120" x2="170" y2="120" stroke="#3b82f6" strokeWidth="1" opacity="0.4" />

        {/* Corner accents */}
        <circle cx="25" cy="30" r="2" fill="#3b82f6" opacity="0.6" />
        <circle cx="175" cy="30" r="2" fill="#3b82f6" opacity="0.6" />
        <circle cx="25" cy="170" r="2" fill="#3b82f6" opacity="0.6" />
        <circle cx="175" cy="170" r="2" fill="#3b82f6" opacity="0.6" />
      </svg>

      {/* Text */}
      <div className="text-center">
        <div
          style={{
            fontSize: `${textSize}px`,
            fontWeight: 700,
            letterSpacing: "2px",
            color: "#1f2937",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          THEMISIA
        </div>
        <div
          style={{
            fontSize: `${subtextSize}px`,
            fontWeight: 400,
            letterSpacing: "0.5px",
            color: "#6b7280",
            fontFamily: "'Playfair Display', serif",
            marginTop: "2px",
          }}
        >
          Sua nova sócia digital.
        </div>
      </div>
    </div>
  );
}
