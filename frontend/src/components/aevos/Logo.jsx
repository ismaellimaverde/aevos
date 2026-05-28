import React from "react";

// AEVOS logo: real cyan symbol (PNG with transparent background) + "AEVOS" wordmark in Poppins.
// variant="dark" → wordmark in black (use on white/light backgrounds)
// variant="light" → wordmark in white (use on black/dark backgrounds)
const Logo = ({ variant = "dark", className = "", showWordmark = true, size = 36 }) => {
  const main = variant === "light" ? "#FFFFFF" : "#000000";
  return (
    <div className={`inline-flex items-center gap-2 ${className}`} aria-label="AEVOS — Ciência que multiplica vida">
      <img
        src="/assets/aevos-symbol.png"
        alt="AEVOS"
        width={size}
        height={size}
        style={{ width: size, height: size, objectFit: "contain" }}
        draggable={false}
      />
      {showWordmark && (
        <span
          className="font-display font-bold tracking-[0.22em] text-[1.05rem]"
          style={{ color: main }}
        >
          AEVOS
        </span>
      )}
    </div>
  );
};

export default Logo;
