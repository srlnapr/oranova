import React from "react";

export function SparkleIcon({ className = "w-4 h-4 text-[#F2A65A]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
    </svg>
  );
}

export function DecorativeHills({
  className = "w-full overflow-hidden leading-none",
  color = "#C9DDC4",
  opacity = 0.35,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 60C240 100 480 20 720 50C960 80 1200 30 1440 60V120H0V60Z"
          fill={color}
          fillOpacity={opacity}
        />
        <path
          d="M0 80C320 40 640 100 960 70C1200 50 1360 85 1440 90V120H0V80Z"
          fill={color}
          fillOpacity={opacity * 0.7}
        />
      </svg>
    </div>
  );
}
