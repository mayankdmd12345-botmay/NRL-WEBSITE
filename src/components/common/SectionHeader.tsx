import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  accent?: "magenta" | "blue";
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  badge,
  accent = "magenta",
  centered = false,
  className,
}: SectionHeaderProps) {
  const accentBarColor = accent === "magenta" ? "bg-[#E91E79]" : "bg-[#168CFF]";
  const badgeBorderColor =
    accent === "magenta"
      ? "border-[#E91E79]/40 text-[#E91E79] bg-[#E91E79]/10"
      : "border-[#168CFF]/40 text-[#168CFF] bg-[#168CFF]/10";

  return (
    <div
      className={cn(
        "space-y-2 mb-8 md:mb-12",
        centered && "text-center flex flex-col items-center",
        className
      )}
    >
      {badge && (
        <span
          className={cn(
            "inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider font-tech uppercase border mb-1",
            badgeBorderColor
          )}
        >
          {badge}
        </span>
      )}

      <div className={cn("flex items-center gap-3", centered && "justify-center")}>
        <div className={cn("w-1.5 h-7 rounded-sm flex-shrink-0", accentBarColor)} />
        <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl tracking-wide text-white uppercase">
          {title}
        </h2>
      </div>

      {subtitle && (
        <p className={cn("text-sm sm:text-base text-[#B8C1D1] max-w-2xl leading-relaxed", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
