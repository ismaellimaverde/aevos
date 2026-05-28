import React from "react";

// AEVOS wordmark + symbol. SVG monoline — no gradients.
// Two color modes: dark (default symbol black, wordmark black, accent cyan)
//                  light (symbol white, wordmark white, accent cyan)
const Logo = ({ variant = "dark", className = "", showWordmark = true }) => {
  const main = variant === "light" ? "#FFFFFF" : "#000000";
  const accent = "#00C4FF";

  return (
    <div className={`inline-flex items-center gap-2 ${className}`} aria-label="AEVOS">
      <svg
        viewBox="0 0 64 64"
        width="36"
        height="36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer hex shape */}
        <path
          d="M32 4 L56 18 V46 L32 60 L8 46 V18 Z"
          stroke={main}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Inner A */}
        <path
          d="M22 44 L32 20 L42 44"
          stroke={main}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26 36 H38"
          stroke={main}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Cyan accent dot — represents 'science' */}
        <circle cx="32" cy="14" r="2.2" fill={accent} />
      </svg>
      {showWordmark && (
        <span
          className="font-display font-bold tracking-[0.18em] text-[1.05rem]"
          style={{ color: main }}
        >
          AEVOS
        </span>
      )}
    </div>
  );
};

export default Logo;
