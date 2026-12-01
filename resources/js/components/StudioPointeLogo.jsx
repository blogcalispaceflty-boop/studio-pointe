import React from "react";

export default function StudioPointeLogo({
  color = "currentColor",
  variant = "horizontal",
  className = "",
}) {
  const stacked = variant === "stacked";

  return (
    <div
      className={`inline-flex shrink-0 items-center transition-colors duration-500 ${
        stacked
          ? "flex-col justify-center gap-2 text-center"
          : "flex-row gap-3"
      } ${className}`}
      style={{ color }}
      role="img"
      aria-label="Studio Pointe Apartments"
    >

      {/* LOGO TEXT */}
      <div className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-serif text-[19px] font-bold tracking-[0.08em] sm:text-[22px] lg:text-[24px]">
          STUDIO POINTE
        </span>

        <span className="mt-1 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.38em] text-sunrise-accent sm:text-[10px]">
          APARTMENTS • LOS ANGELES
        </span>
      </div>
    </div>
  );
}
