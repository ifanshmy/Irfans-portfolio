"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useState } from "react";
import type { ProjectModelKind } from "@/content/site";

function ProjectAssembly({ kind, explode }: { kind: ProjectModelKind; explode: number }) {
  const e = explode;

  if (kind === "smartplug") {
    // ESP32 Smart Plug Enclosure + PCB + PZEM Coil + OLED Faceplate
    return (
      <group rotation={[0.3, -0.5, 0]}>
        {/* Rear housing */}
        <mesh position={[0, 0, -0.45 - e * 0.9]}>
          <boxGeometry args={[1.6, 2.2, 0.4]} />
          <meshStandardMaterial color="#181f29" metalness={0.6} roughness={0.45} />
        </mesh>
        {/* Main PCB */}
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[1.35, 1.9, 0.08]} />
          <meshStandardMaterial color="#1e2d24" metalness={0.4} roughness={0.5} />
        </mesh>
        {/* ESP32 RF shield */}
        <mesh position={[0, 0.35, 0.1 + e * 0.35]}>
          <boxGeometry args={[0.72, 0.82, 0.14]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* PZEM-004T toroidal current transformer */}
        <mesh position={[0, -0.48, 0.12 + e * 0.6]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.32, 0.09, 16, 48]} />
          <meshStandardMaterial color="#c87d4b" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Front LVGL Display Bezel */}
        <mesh position={[0, 0, 0.42 + e * 1.05]}>
          <boxGeometry args={[1.6, 2.2, 0.12]} />
          <meshStandardMaterial color="#11151c" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.25, 0.5 + e * 1.15]}>
          <planeGeometry args={[1.05, 0.72]} />
          <meshStandardMaterial color="#c87d4b" emissive="#c87d4b" emissiveIntensity={0.35} />
        </mesh>
      </group>
    );
  }

  if (kind === "steering") {
    // Autonomous Steering Column + Rack & Pinion + Fuzzy Sensor Arc
    return (
      <group rotation={[0.35, 0.45, 0]}>
        {/* Steering wheel rim */}
        <mesh position={[0, 0.25 + e * 0.55, 0.65 + e * 0.7]}>
          <torusGeometry args={[0.92, 0.085, 20, 64]} />
          <meshStandardMaterial color="#1f2733" metalness={0.82} roughness={0.28} />
        </mesh>
        {/* Copper centre hub */}
        <mesh position={[0, 0.25 + e * 0.55, 0.65 + e * 0.7]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.26, 0.26, 0.18, 24]} />
          <meshStandardMaterial color="#c87d4b" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Steering column shaft */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 1.5, 20]} />
          <meshStandardMaterial color="#64748b" metalness={0.88} roughness={0.24} />
        </mesh>
        {/* Rack housing */}
        <mesh position={[0, -0.35 - e * 0.5, -0.75 - e * 0.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 2.6, 20]} />
          <meshStandardMaterial color="#27313f" metalness={0.85} roughness={0.3} />
        </mesh>
        {/* Pinion gear ring */}
        <mesh position={[0, -0.15 - e * 0.25, -0.75 - e * 0.5]}>
          <torusGeometry args={[0.28, 0.06, 12, 24]} />
          <meshStandardMaterial color="#c87d4b" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    );
  }

  if (kind === "cnc") {
    // CNC Spindle Assembly + Bearing Collar + Endmill Toolholder
    return (
      <group rotation={[0.25, -0.4, 0]}>
        {/* Upper motor housing */}
        <mesh position={[0, 0.9 + e * 0.75, 0]}>
          <cylinderGeometry args={[0.65, 0.65, 1.1, 32]} />
          <meshStandardMaterial color="#1d2430" metalness={0.85} roughness={0.28} />
        </mesh>
        {/* Copper cooling collar */}
        <mesh position={[0, 0.25 + e * 0.25, 0]}>
          <cylinderGeometry args={[0.72, 0.72, 0.24, 32]} />
          <meshStandardMaterial color="#c87d4b" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Spindle nose */}
        <mesh position={[0, -0.35 - e * 0.25, 0]}>
          <cylinderGeometry args={[0.45, 0.3, 0.7, 28]} />
          <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Toolholder & carbide endmill */}
        <mesh position={[0, -1.05 - e * 0.75, 0]}>
          <cylinderGeometry args={[0.12, 0.1, 0.85, 16]} />
          <meshStandardMaterial color="#df9563" metalness={0.95} roughness={0.15} />
        </mesh>
        {/* Workpiece datum block */}
        <mesh position={[0, -1.75 - e * 1.0, 0]}>
          <boxGeometry args={[1.9, 0.28, 1.4]} />
          <meshStandardMaterial color="#121720" metalness={0.7} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  // Default: Multi-ring Ledger / Precision Gyroscope Core (TradeDesk)
  return (
    <group rotation={[0.3, 0.4, 0]}>
      <mesh position={[0, 0, -e * 0.75]}>
        <torusGeometry args={[1.25, 0.08, 20, 72]} />
        <meshStandardMaterial color="#26303d" metalness={0.86} roughness={0.25} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[0.92, 0.06, 18, 64]} />
        <meshStandardMaterial color="#c87d4b" metalness={0.92} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, e * 0.85]}>
        <octahedronGeometry args={[0.52, 0]} />
        <meshStandardMaterial color="#c87d4b" metalness={0.92} roughness={0.18} flatShading />
      </mesh>
    </group>
  );
}

export default function ModelScene({ kind }: { kind: ProjectModelKind }) {
  const [explode, setExplode] = useState(0);

  return (
    <div className="absolute inset-0">
      <Canvas dpr={[1, 1.5]} camera={{ fov: 36, position: [3.8, 2.5, 5.4] }}>
        <color attach="background" args={["#090b0e"]} />
        <ambientLight intensity={0.75} color="#dbe4f0" />
        <directionalLight position={[4, 5, 5]} intensity={2.4} color="#fff5eb" />
        <directionalLight position={[-5, -2, 4]} intensity={1.55} color="#94a3b8" />
        <pointLight position={[2.2, 1.4, 2.5]} intensity={3.2} color="#c87d4b" />
        <ProjectAssembly kind={kind} explode={explode} />
        <OrbitControls makeDefault enableDamping dampingFactor={0.07} />
      </Canvas>

      <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-4 border border-border-subtle bg-background/85 px-4 py-2.5 backdrop-blur-sm">
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-foreground-muted">
          Drag to orbit · Scroll to zoom
        </span>
        <label className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase text-foreground">
          <span>Explode</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={explode}
            onChange={(e) => setExplode(Number(e.target.value))}
            className="w-28 accent-[var(--accent)] cursor-pointer"
          />
          <span className="w-9 text-right text-accent">{Math.round(explode * 100)}%</span>
        </label>
      </div>
    </div>
  );
}
