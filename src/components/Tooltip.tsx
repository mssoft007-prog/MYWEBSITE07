import React, { useState } from "react";
import { HelpCircle } from "lucide-react";

interface TooltipProps {
  contentEn: string;
  contentAr: string;
  isAr?: boolean;
  className?: string;
  position?: "top" | "bottom" | "left" | "right";
}

export default function Tooltip({
  contentEn,
  contentAr,
  isAr = false,
  className = "",
  position = "top"
}: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  const positionClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2"
  };

  const arrowClasses = {
    top: "top-full left-1/2 -translate-x-1/2 border-t-slate-950 border-x-transparent border-b-transparent",
    bottom: "bottom-full left-1/2 -translate-x-1/2 border-b-slate-950 border-x-transparent border-t-transparent",
    left: "left-full top-1/2 -translate-y-1/2 border-l-slate-950 border-y-transparent border-r-transparent",
    right: "right-full top-1/2 -translate-y-1/2 border-r-slate-950 border-y-transparent border-l-transparent"
  };

  return (
    <span 
      className={`relative inline-flex items-center text-slate-400 hover:text-brand-blue transition-colors group cursor-help z-30 ${className}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={() => setIsOpen(!isOpen)}
    >
      <HelpCircle size={13} className="shrink-0" />
      
      {/* Tooltip Box */}
      <span
        className={`absolute pointer-events-none transition-all duration-200 w-56 p-2.5 bg-slate-950 text-white text-[10px] leading-relaxed rounded-lg border border-slate-800 shadow-xl z-50 text-left font-sans ${positionClasses[position]} ${
          isOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
        }`}
      >
        <span className="block font-medium">
          {isAr ? contentAr : contentEn}
        </span>
        {/* Underlay Arrow */}
        <span 
          className={`absolute border-[5px] ${arrowClasses[position]}`}
          aria-hidden="true"
        />
      </span>
    </span>
  );
}
