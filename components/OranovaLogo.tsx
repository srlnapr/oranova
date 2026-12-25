import React from "react";

interface OranovaLogoProps {
  subtitle?: string;
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function OranovaLogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="oranovaPeelTop" x1="25" y1="15" x2="105" y2="65" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="55%" stopColor="#FF8F00" />
          <stop offset="100%" stopColor="#FF6D00" />
        </linearGradient>
        <linearGradient id="oranovaPeelMid" x1="10" y1="45" x2="105" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF9800" />
          <stop offset="60%" stopColor="#FF6D00" />
          <stop offset="100%" stopColor="#F4511E" />
        </linearGradient>
        <linearGradient id="oranovaPeelBot" x1="20" y1="75" x2="95" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFB300" />
          <stop offset="65%" stopColor="#FF7A00" />
          <stop offset="100%" stopColor="#E65100" />
        </linearGradient>
      </defs>

      <path
        d="M36 22C42 12 62 11 79 21C97 31 107 52 103 69C101 55 89 47 72 47C57 47 45 43 38 35C34 30 33 26 36 22Z"
        fill="url(#oranovaPeelTop)"
      />
      <path
        d="M15 47C22 39 36 46 53 53C70 60 88 57 98 69C102 74 103 82 99 88C91 74 75 68 55 68C36 68 20 63 14 54C12 51 13 49 15 47Z"
        fill="url(#oranovaPeelMid)"
      />
      <path
        d="M22 79C31 74 47 77 63 83C78 88 89 96 90 105C76 112 54 112 38 103C25 95 17 85 22 79Z"
        fill="url(#oranovaPeelBot)"
      />
    </svg>
  );
}

export function OranovaLogo({
  subtitle = "From Peel to Possibility",
  variant = "light",
  size = "md",
  className = "",
}: OranovaLogoProps) {
  if (variant === "light") {
    const sizeClass =
      size === "sm"
        ? "h-9 w-[128px]"
        : size === "lg"
          ? "h-14 w-[200px]"
          : "h-11 w-[156px]";

    return (
      <div className={`inline-flex items-center shrink-0 ${sizeClass} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/oranova-logo.png"
          alt="ORANOVA — From Peel to Possibility"
          className="w-full h-full object-contain object-left"
        />
      </div>
    );
  }

  const iconSize = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-11 h-11" : "w-9 h-9";
  const titleSize = size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";
  const subSize = size === "sm" ? "text-[8px]" : size === "lg" ? "text-[10px]" : "text-[9px]";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <OranovaLogoMark className={`${iconSize} shrink-0 drop-shadow-sm`} />
      <div className="flex flex-col leading-none">
        <span className={`font-sans font-extrabold tracking-tight uppercase ${titleSize} text-[#FF8F1F]`}>
          ORANOVA
        </span>
        {subtitle && (
          <span className={`font-semibold tracking-wide mt-0.5 ${subSize} text-[#A7D1AB]`}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}

export default OranovaLogo;
