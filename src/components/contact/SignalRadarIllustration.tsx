"use client";

import React, { useState } from "react";
import { Radio, MapPin, Wifi } from "lucide-react";
import SpatialCard from "@/components/common/SpatialCard";

export default function SignalRadarIllustration() {
  const [pingCount, setPingCount] = useState(0);
  const [lastLatency, setLastLatency] = useState(8);

  const triggerPing = () => {
    setPingCount((c) => c + 1);
    setLastLatency(Math.round(6 + Math.random() * 6));
  };

  return (
    <SpatialCard className="p-6 space-y-4" intensity={3}>
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-[#168CFF]" />
          <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
            COMMS BEACON // CMS SEC-11 ROHINI
          </span>
        </div>
        <button
          type="button"
          onClick={triggerPing}
          className="spatial-pill px-3 py-1 rounded-full text-[11px] font-mono text-[#168CFF] hover:border-[#168CFF] transition-colors flex items-center gap-1.5"
        >
          <Wifi className="w-3 h-3" />
          <span>PING LAB</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        <div className="sm:col-span-5 bg-[#080D19]/85 border border-white/10 rounded-xl p-3 flex justify-center">
          <svg viewBox="0 0 200 200" className="w-full max-w-[165px] h-auto select-none">
            <circle cx="100" cy="100" r="85" fill="#0B1322" stroke="#273449" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="58" fill="none" stroke="#273449" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="100" cy="100" r="32" fill="none" stroke="#168CFF" strokeWidth="1.2" strokeOpacity="0.6">
              <animate attributeName="r" values="20;80" dur="3s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.8;0" dur="3s" repeatCount="indefinite" />
            </circle>
            <line x1="15" y1="100" x2="185" y2="100" stroke="#273449" strokeWidth="1" />
            <line x1="100" y1="15" x2="100" y2="185" stroke="#273449" strokeWidth="1" />
            <circle cx="100" cy="100" r="8" fill="#E91E79" stroke="#FFFFFF" strokeWidth="2" />
            <text x="100" y="180" textAnchor="middle" fill="#7E8B9F" fontSize="8" fontFamily="monospace">
              28.73° N, 77.11° E
            </text>
          </svg>
        </div>

        <div className="sm:col-span-7 space-y-3 text-xs">
          <div className="flex items-start gap-2 text-[#B8C1D1]">
            <MapPin className="w-4 h-4 text-[#E91E79] flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">DBRA CM SHRI School, Sector-11, Rohini</strong>
              <span>New Delhi, India — Robotics &amp; Engineering Lab</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
            <div className="bg-[#080D19]/75 border border-white/10 rounded-lg p-2.5">
              <span className="text-[10px] text-[#7E8B9F] block">SIGNAL RTT</span>
              <span className="text-sm font-bold text-[#168CFF]">{lastLatency} ms</span>
            </div>
            <div className="bg-[#080D19]/75 border border-white/10 rounded-lg p-2.5">
              <span className="text-[10px] text-[#7E8B9F] block">PINGS SENT</span>
              <span className="text-sm font-bold text-white">{pingCount}</span>
            </div>
          </div>
        </div>
      </div>
    </SpatialCard>
  );
}
