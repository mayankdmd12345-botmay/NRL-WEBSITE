"use client";

import React, { Suspense, useRef, useState, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import * as THREE from "three";

const COLOR_PRESETS = [
  { id: "silver", label: "Alloy Silver", color: "#cbd5e1", outline: "#168CFF" },
  { id: "blue", label: "NRL Blue", color: "#60a5fa", outline: "#ffffff" },
  { id: "pink", label: "Hyper Pink", color: "#f472b6", outline: "#168CFF" },
];

function LoadingOverlay() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#080D19]/90 gap-3 pointer-events-none">
      <div className="w-10 h-10 rounded-full border-2 border-[#273449] border-t-[#168CFF] animate-spin" />
      <div className="text-xs font-mono text-white">
        Loading 3D Robot… {Math.round(progress)}%
      </div>
      <div className="w-48 h-1.5 bg-[#101827] rounded-full overflow-hidden border border-[#273449]">
        <div
          className="h-full bg-[#168CFF] transition-all duration-150"
          style={{ width: `${Math.round(progress)}%` }}
        />
      </div>
    </div>
  );
}

/* ─── Normalized, Bright GLB Robot Mesh with 1-Draw-Call Outline ───────── */
function RobotModel({
  outlineEnabled,
  wireframeEnabled,
  meshColor,
  outlineColor,
}: {
  outlineEnabled: boolean;
  wireframeEnabled: boolean;
  meshColor: string;
  outlineColor: string;
}) {
  const { scene } = useGLTF("/models/robot.glb");

  // Clone scene once; ensure normals exist if missing
  const { mainScene, outlineScene } = useMemo(() => {
    const main = scene.clone(true);
    const out = scene.clone(true);
    main.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        if (!m.geometry.attributes.normal) {
          m.geometry.computeVertexNormals();
        }
      }
    });
    return { mainScene: main, outlineScene: out };
  }, [scene]);

  // Update main material
  useEffect(() => {
    mainScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(meshColor),
          metalness: 0.35,
          roughness: 0.42,
          wireframe: wireframeEnabled,
          side: THREE.DoubleSide,
        });
      }
    });
  }, [mainScene, meshColor, wireframeEnabled]);

  // Update inverted-hull outline material (fast, zero-lag, 1 draw call)
  useEffect(() => {
    outlineScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.material = new THREE.MeshBasicMaterial({
          color: new THREE.Color(outlineColor),
          side: THREE.BackSide,
        });
      }
    });
  }, [outlineScene, outlineColor]);

  return (
    <group position={[0, -0.75, 0]}>
      <primitive object={mainScene} />
      {outlineEnabled && (
        <primitive object={outlineScene} scale={1.018} />
      )}
    </group>
  );
}

/* ─── Main Exported 3D GLB Viewer ─────────────────────────────────────── */
export default function RobotViewer3DInner() {
  const [outlineEnabled, setOutlineEnabled] = useState(true);
  const [wireframeEnabled, setWireframeEnabled] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [presetIdx, setPresetIdx] = useState(0);
  const controlsRef = useRef<any>(null);

  const preset = COLOR_PRESETS[presetIdx];

  const resetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div className="cinematic-keep-dark relative w-full h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[480px] rounded-xl overflow-hidden bg-[#0B1221] border border-[#273449]">
      <LoadingOverlay />

      {/* Top Controls Bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 bg-[#080D19]/90 border border-[#273449] rounded px-3 py-1.5">
          <span className="text-[10px] font-tech uppercase text-[#7E8B9F]">
            3D GLB
          </span>
          <span className="text-[10px] font-mono text-[#168CFF]">
            NRL-2026 HYPERDRIVE
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {COLOR_PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetIdx(idx)}
              className={`px-2.5 py-1.5 rounded text-[10px] font-tech font-bold uppercase border transition-colors ${
                presetIdx === idx
                  ? "bg-[#162032] border-white text-white"
                  : "bg-[#080D19]/90 border-[#273449] text-[#7E8B9F] hover:text-white"
              }`}
            >
              {p.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setOutlineEnabled((v) => !v)}
            className={`px-2.5 py-1.5 rounded text-[10px] font-tech font-bold uppercase border transition-colors ${
              outlineEnabled
                ? "bg-[#168CFF]/20 border-[#168CFF] text-[#168CFF]"
                : "bg-[#080D19]/90 border-[#273449] text-[#7E8B9F] hover:text-white"
            }`}
          >
            Outline: {outlineEnabled ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={() => setWireframeEnabled((v) => !v)}
            className={`px-2.5 py-1.5 rounded text-[10px] font-tech font-bold uppercase border transition-colors ${
              wireframeEnabled
                ? "bg-[#E91E79]/20 border-[#E91E79] text-[#E91E79]"
                : "bg-[#080D19]/90 border-[#273449] text-[#7E8B9F] hover:text-white"
            }`}
          >
            Wireframe
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`px-2.5 py-1.5 rounded text-[10px] font-tech font-bold uppercase border transition-colors ${
              autoRotate
                ? "bg-emerald-500/15 border-emerald-500 text-emerald-400"
                : "bg-[#080D19]/90 border-[#273449] text-[#7E8B9F] hover:text-white"
            }`}
          >
            Spin: {autoRotate ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            onClick={() => setShowGrid((v) => !v)}
            className={`px-2.5 py-1.5 rounded text-[10px] font-tech font-bold uppercase border transition-colors ${
              showGrid
                ? "bg-[#162032] border-[#273449] text-white"
                : "bg-[#080D19]/90 border-[#273449] text-[#7E8B9F] hover:text-white"
            }`}
          >
            Grid
          </button>

          <button
            type="button"
            onClick={resetCamera}
            className="px-2.5 py-1.5 rounded text-[10px] font-tech font-bold uppercase border bg-[#080D19]/90 border-[#273449] text-[#B8C1D1] hover:text-white transition-colors"
          >
            Reset View
          </button>
        </div>
      </div>

      {/* Bottom Controls Hint */}
      <div className="absolute bottom-3 right-3 z-10 text-[10px] font-tech text-[#B8C1D1] bg-[#080D19]/90 border border-[#273449] rounded px-2.5 py-1">
        Drag to rotate · Scroll to zoom · Right-drag to pan
      </div>

      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [2.8, 1.9, 3.2], fov: 42, near: 0.05, far: 100 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        style={{ background: "#0B1221" }}
      >
        {/* Bright 4-way studio lighting so every angle is clearly visible */}
        <ambientLight intensity={0.65} />
        <hemisphereLight args={["#f8fafc", "#1e293b", 1.1]} />
        <directionalLight position={[5, 8, 5]} intensity={1.6} color="#ffffff" />
        <directionalLight position={[-5, 4, -5]} intensity={1.0} color="#93c5fd" />
        <directionalLight position={[0, -4, 4]} intensity={0.5} color="#cbd5e1" />

        {showGrid && (
          <gridHelper args={[8, 16, "#168CFF", "#1e293b"]} position={[0, -0.76, 0]} />
        )}

        <Suspense fallback={null}>
          <RobotModel
            outlineEnabled={outlineEnabled}
            wireframeEnabled={wireframeEnabled}
            meshColor={preset.color}
            outlineColor={preset.outline}
          />
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.08}
          enablePan
          enableZoom
          minDistance={1.2}
          maxDistance={9}
          autoRotate={autoRotate}
          autoRotateSpeed={1.2}
        />
      </Canvas>
    </div>
  );
}
