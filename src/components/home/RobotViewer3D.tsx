"use client";

import React from "react";
import dynamic from "next/dynamic";

const RobotViewer3D = dynamic(() => import("./RobotViewer3DInner"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center h-full min-h-[480px] gap-3 bg-[#080D19] border border-[#273449] rounded-xl">
      <div className="w-10 h-10 rounded-full border-2 border-[#273449] border-t-[#168CFF] animate-spin" />
      <span className="text-xs font-tech text-[#7E8B9F]">
        Initializing 3D GLB Viewer…
      </span>
    </div>
  ),
});

export default function RobotViewer3D_Wrapper() {
  return <RobotViewer3D />;
}
