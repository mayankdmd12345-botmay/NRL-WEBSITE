"use client";

import React from "react";

interface WaveGeneratorIllustrationProps {
  waveDistance: number;
  turbulence: number;
  isStorm: boolean;
}

export default function WaveGeneratorIllustration({
  waveDistance,
  turbulence,
  isStorm,
}: WaveGeneratorIllustrationProps) {
  // Buoy vertical position: normal floats at y=110, storm submerges to y=175
  const buoyY = isStorm ? 172 : Math.max(92, Math.min(128, 145 - waveDistance * 0.25));
  const waveAmp = Math.min(28, Math.max(6, turbulence / 35));

  return (
    <div className="bg-[#080D19] border border-[#273449] rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono text-[#7E8B9F] uppercase">
          LIVE BUOY &amp; SERVO SUBMERSION DIAGRAM
        </span>
        <span
          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
            isStorm
              ? "bg-[#E91E79]/15 border-[#E91E79] text-[#E91E79]"
              : "bg-emerald-500/15 border-emerald-500 text-emerald-400"
          }`}
        >
          {isStorm ? "STORM SUBMERGED (SERVO 90°)" : "NORMAL GENERATION (PWM 180)"}
        </span>
      </div>

      <svg viewBox="0 0 440 220" className="w-full h-auto select-none">
        {/* Sky / Air */}
        <rect x="0" y="0" width="440" height="115" fill="#0B1322" />
        {/* Ocean Water */}
        <rect x="0" y="115" width="440" height="105" fill="#0D223B" />

        {/* Dynamic Wave Surface */}
        <path
          d={`M 0 115 Q 55 ${115 - waveAmp} 110 115 T 220 115 T 330 115 T 440 115 L 440 220 L 0 220 Z`}
          fill="#168CFF"
          fillOpacity="0.18"
        />
        <path
          d={`M 0 115 Q 55 ${115 - waveAmp} 110 115 T 220 115 T 330 115 T 440 115`}
          fill="none"
          stroke={isStorm ? "#E91E79" : "#168CFF"}
          strokeWidth="2.5"
        />

        {/* Seafloor Anchor */}
        <rect x="190" y="198" width="60" height="14" rx="3" fill="#1E293B" stroke="#273449" strokeWidth="1.5" />
        <line x1="220" y1={buoyY + 24} x2="220" y2="198" stroke="#7E8B9F" strokeWidth="2" strokeDasharray="4 3" />

        {/* Buoy + Generator Unit */}
        <g transform={`translate(220, ${buoyY})`} style={{ transition: "transform 0.4s ease-out" }}>
          <rect
            x="-34"
            y="-22"
            width="68"
            height="44"
            rx="8"
            fill={isStorm ? "#2A121C" : "#102822"}
            stroke={isStorm ? "#E91E79" : "#10B981"}
            strokeWidth="2"
          />
          <text x="0" y="-3" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace" fontWeight="bold">
            WAVE GEN
          </text>
          <text x="0" y="11" textAnchor="middle" fill={isStorm ? "#E91E79" : "#10B981"} fontSize="8" fontFamily="monospace">
            {isStorm ? "IDLE / SAFE" : "ACTIVE"}
          </text>
        </g>

        {/* Ultrasonic Sensor Mast */}
        <rect x="34" y="46" width="12" height="152" fill="#1E293B" />
        <rect x="46" y="54" width="38" height="22" rx="4" fill="#101827" stroke="#168CFF" strokeWidth="1.5" />
        <text x="65" y="68" textAnchor="middle" fill="#168CFF" fontSize="7.5" fontFamily="monospace">
          HC-SR04
        </text>
        <line x1="84" y1="65" x2="180" y2="105" stroke="#168CFF" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
        <text x="145" y="75" fill="#B8C1D1" fontSize="8" fontFamily="monospace">
          Clearance: {waveDistance} cm
        </text>
      </svg>
    </div>
  );
}
