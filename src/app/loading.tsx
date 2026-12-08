import React from "react";
import { Cpu } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center bg-transparent px-4 py-16">
      <div className="spatial-panel rounded-2xl border border-[#8B5CF6]/30 p-8 flex flex-col items-center text-center space-y-5 max-w-xs w-full">
        <div className="relative w-20 h-20 flex items-center justify-center">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full animate-spin"
            style={{ animationDuration: "1.8s" }}
          >
            <defs>
              <linearGradient id="routeLoadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E91E79" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#168CFF" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="url(#routeLoadGrad)"
              strokeWidth="4"
              strokeDasharray="110 70"
              strokeLinecap="round"
            />
          </svg>
          <Cpu className="w-7 h-7 text-white absolute" />
        </div>

        <div className="space-y-1">
          <p className="font-heading font-black text-base text-white uppercase tracking-wider">
            LOADING SECTOR
          </p>
          <p className="text-[11px] font-mono text-[#168CFF] uppercase tracking-widest">
            TEAM 11 CM SHRI • 297
          </p>
        </div>
      </div>
    </div>
  );
}
