"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { getTier, type DeviceTier } from "@/lib/tier";
import { contourFragmentShader, contourVertexShader } from "./shaders";

export type HeroModelMode = "assembled" | "exploded" | "wireframe";

function ContourBackdrop({ reduced }: { reduced: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size, viewport } = useThree();

  const initialUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(1440, 900) },
    }),
    []
  );

  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uResolution.value.set(size.width, size.height);
    }
  }, [size.width, size.height]);

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    if (!reduced) {
      mat.uniforms.uTime.value += Math.min(delta, 0.05);
    }
    mat.uniforms.uPointer.value.lerp(state.pointer, 0.08);
  });

  return (
    <mesh position={[0, 0, -4.5]} scale={[viewport.width * 1.9, viewport.height * 1.9, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={contourVertexShader}
        fragmentShader={contourFragmentShader}
        uniforms={initialUniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

function MechanicalAssembly({
  mode,
  tier,
  onReady,
}: {
  mode: HeroModelMode;
  tier: DeviceTier;
  onReady: () => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Group>(null);
  const midRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const datumRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);

  const explodeProgress = useRef(0);
  const readyFired = useRef(false);
  const { viewport } = useThree();

  const isWide = viewport.width > 7.2;
  const baseX = isWide ? 1.65 : 0;
  const baseY = isWide ? -0.05 : 0.35;
  const baseScale = isWide ? 1.05 : 0.72;

  const isWire = mode === "wireframe";

  const bolts = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return {
        pos: [Math.cos(a) * 1.92, Math.sin(a) * 1.92, 0] as [number, number, number],
        rot: [0, 0, a] as [number, number, number],
      };
    });
  }, []);

  const pins = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return {
        pos: [Math.cos(a) * 1.42, Math.sin(a) * 1.42, 0] as [number, number, number],
        rot: [0, 0, a] as [number, number, number],
      };
    });
  }, []);

  const datumTicks = useMemo(() => {
    return Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      const major = i % 3 === 0;
      const r = 2.48;
      return {
        pos: [Math.cos(a) * r, Math.sin(a) * r, 0] as [number, number, number],
        rot: [0, 0, a] as [number, number, number],
        len: major ? 0.16 : 0.07,
        major,
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (!readyFired.current) {
      readyFired.current = true;
      onReady();
    }

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scrollRatio =
      typeof window !== "undefined" ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4) : 0;

    // Smoothly interpolate CAD explode state
    const targetExplode = mode === "exploded" ? 1 : 0;
    explodeProgress.current = THREE.MathUtils.lerp(explodeProgress.current, targetExplode, 0.08);
    const ex = explodeProgress.current;

    if (rootRef.current) {
      const targetRotY = (tier.interactive ? state.pointer.x * 0.42 : 0) + scrollRatio * 0.65;
      const targetRotX = (tier.interactive ? -state.pointer.y * 0.28 : 0) + scrollRatio * 0.22;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.07);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.07);
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, baseX, 0.08);
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        baseY + scrollRatio * 0.45,
        0.08
      );
    }

    if (keyLightRef.current && tier.interactive) {
      keyLightRef.current.position.x = THREE.MathUtils.lerp(
        keyLightRef.current.position.x,
        3.5 + state.pointer.x * 4,
        0.08
      );
      keyLightRef.current.position.y = THREE.MathUtils.lerp(
        keyLightRef.current.position.y,
        3.5 + state.pointer.y * 3,
        0.08
      );
    }

    if (!tier.reduced) {
      if (outerRef.current) {
        outerRef.current.rotation.z = t * 0.08;
        outerRef.current.position.z = -ex * 0.85;
      }
      if (midRef.current) {
        midRef.current.rotation.x = Math.PI * 0.22 + t * 0.24;
        midRef.current.rotation.y = t * 0.16;
        midRef.current.position.z = ex * 0.05;
      }
      if (innerRef.current) {
        innerRef.current.rotation.y = -t * 0.34;
        innerRef.current.rotation.z = Math.PI * 0.15 + t * 0.18;
        innerRef.current.position.z = ex * 0.72;
      }
      if (coreRef.current) {
        coreRef.current.rotation.x = t * 0.42;
        coreRef.current.rotation.y = -t * 0.36;
        coreRef.current.position.z = ex * 1.32;
      }
      if (datumRef.current) {
        datumRef.current.rotation.z = -t * 0.04;
        datumRef.current.position.z = -0.35 - ex * 1.2;
      }
    } else {
      if (outerRef.current) outerRef.current.position.z = -ex * 0.85;
      if (midRef.current) {
        midRef.current.rotation.x = Math.PI * 0.22;
        midRef.current.position.z = ex * 0.05;
      }
      if (innerRef.current) {
        innerRef.current.rotation.z = Math.PI * 0.15;
        innerRef.current.position.z = ex * 0.72;
      }
      if (coreRef.current) coreRef.current.position.z = ex * 1.32;
      if (datumRef.current) datumRef.current.position.z = -0.35 - ex * 1.2;
    }

    // Keep unused dt referenced cleanly for lint
    void dt;
  });

  return (
    <>
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <directionalLight ref={keyLightRef} position={[4, 4, 5]} intensity={2.4} color="#fff4ea" />
      <directionalLight position={[-5, -2, 3]} intensity={1.15} color="#64748b" />
      <pointLight position={[2.2, 1.2, 2.5]} intensity={3.2} distance={10} color="#c87d4b" />
      <pointLight position={[-3, 2, -2]} intensity={1.6} distance={12} color="#94a3b8" />

      <group ref={rootRef} position={[baseX, baseY, 0]} scale={baseScale}>
        <Float speed={tier.reduced ? 0 : 1.2} rotationIntensity={0.08} floatIntensity={0.22}>
          {/* Precision CAD Datum Ring */}
          <group ref={datumRef} position={[0, 0, -0.35]}>
            <mesh>
              <torusGeometry args={[2.48, 0.006, 8, 96]} />
              <meshBasicMaterial color="#384454" transparent opacity={0.6} />
            </mesh>
            {datumTicks.map((tk, idx) => (
              <mesh key={idx} position={tk.pos} rotation={tk.rot}>
                <boxGeometry args={[tk.len, 0.012, 0.012]} />
                <meshBasicMaterial color={tk.major ? "#c87d4b" : "#475569"} />
              </mesh>
            ))}
          </group>

          {/* Outer Machined Titanium Gimbal Ring */}
          <group ref={outerRef}>
            <mesh>
              <torusGeometry args={[1.92, 0.11, 24, 96]} />
              <meshStandardMaterial
                color="#1c232d"
                metalness={0.86}
                roughness={0.28}
                wireframe={isWire}
              />
            </mesh>
            <mesh>
              <torusGeometry args={[1.92, 0.118, 12, 64]} />
              <meshBasicMaterial color="#475569" wireframe transparent opacity={isWire ? 0.55 : 0.12} />
            </mesh>
            {bolts.map((b, idx) => (
              <mesh key={idx} position={b.pos} rotation={b.rot}>
                <cylinderGeometry args={[0.042, 0.042, 0.26, 6]} />
                <meshStandardMaterial
                  color={idx % 3 === 0 ? "#c87d4b" : "#3a4556"}
                  metalness={0.9}
                  roughness={0.22}
                  wireframe={isWire}
                />
              </mesh>
            ))}
          </group>

          {/* Mid Bearing Gimbal Ring */}
          <group ref={midRef}>
            <mesh>
              <torusGeometry args={[1.42, 0.085, 22, 84]} />
              <meshStandardMaterial
                color="#26303d"
                metalness={0.88}
                roughness={0.24}
                wireframe={isWire}
              />
            </mesh>
            {pins.map((p, idx) => (
              <mesh key={idx} position={p.pos} rotation={p.rot}>
                <boxGeometry args={[0.16, 0.04, 0.18]} />
                <meshStandardMaterial
                  color="#c87d4b"
                  metalness={0.92}
                  roughness={0.2}
                  wireframe={isWire}
                />
              </mesh>
            ))}
          </group>

          {/* Inner Stator Cage */}
          <group ref={innerRef}>
            <mesh>
              <torusGeometry args={[0.96, 0.05, 18, 72]} />
              <meshStandardMaterial
                color="#c87d4b"
                metalness={0.92}
                roughness={0.18}
                wireframe={isWire}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.96, 0.028, 14, 64]} />
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.85}
                roughness={0.28}
                wireframe={isWire}
              />
            </mesh>
          </group>

          {/* Central Machined Copper Nucleus */}
          <group ref={coreRef}>
            <mesh>
              <icosahedronGeometry args={[0.52, 1]} />
              <meshStandardMaterial
                color="#c87d4b"
                metalness={0.92}
                roughness={0.2}
                flatShading
                wireframe={isWire}
              />
            </mesh>
            <mesh scale={1.16}>
              <icosahedronGeometry args={[0.52, 1]} />
              <meshBasicMaterial color="#df9563" wireframe transparent opacity={isWire ? 0.85 : 0.25} />
            </mesh>
          </group>
        </Float>

        {!tier.reduced && tier.name !== "mobile" && (
          <Sparkles count={28} scale={5.2} size={1.6} speed={0.25} opacity={0.32} color="#c87d4b" />
        )}
      </group>
    </>
  );
}

export default function HeroScene({
  mode,
  onReady,
}: {
  mode: HeroModelMode;
  onReady: () => void;
}) {
  const [tier] = useState<DeviceTier>(() => getTier());
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, tier.maxDpr]}
        gl={{ antialias: tier.antialias, alpha: false, powerPreference: "high-performance" }}
        frameloop={visible ? (tier.reduced ? "demand" : "always") : "never"}
        camera={{ fov: 36, position: [0, 0, 7.2] }}
      >
        <color attach="background" args={["#090b0e"]} />
        <ContourBackdrop reduced={tier.reduced} />
        <MechanicalAssembly mode={mode} tier={tier} onReady={onReady} />
      </Canvas>
    </div>
  );
}
