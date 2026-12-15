"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { getTier, type DeviceTier } from "@/lib/tier";

function SculpturalForm({ tier }: { tier: DeviceTier }) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const isWide = viewport.width > 6.8;
  const targetX = isWide ? 2.05 : 0.25;
  const targetY = isWide ? 0.04 : -0.4;
  const targetScale = isWide ? 0.84 : 0.62;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const scrollRatio =
      typeof window !== "undefined"
        ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2)
        : 0;

    if (groupRef.current) {
      const px = tier.interactive ? state.pointer.x : 0;
      const py = tier.interactive ? state.pointer.y : 0;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        px * 0.45 + scrollRatio * 0.45,
        0.055
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -py * 0.28 + 0.12,
        0.055
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.08);
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY + scrollRatio * 0.25,
        0.08
      );
    }

    if (!tier.reduced) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z = t * 0.14;
        outerRingRef.current.rotation.x = Math.PI * 0.22 + Math.sin(t * 0.35) * 0.12;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.y = -t * 0.22;
        innerRingRef.current.rotation.x = Math.PI * 0.48 + Math.cos(t * 0.3) * 0.14;
      }
      if (sphereRef.current) {
        sphereRef.current.rotation.y = t * 0.18;
      }
    }
  });

  return (
    <>
      {/* Soft warm gallery studio lighting */}
      <ambientLight intensity={1.15} color="#faf8f5" />
      <directionalLight position={[5, 7, 6]} intensity={2.2} color="#fff9f2" />
      <directionalLight position={[-6, -3, 4]} intensity={0.95} color="#dce2ea" />
      <pointLight position={[2.5, 1.5, 3.5]} intensity={2.2} distance={10} color="#d69c6c" />

      <group ref={groupRef} position={[targetX, targetY, 0]} scale={targetScale}>
        <Float speed={tier.reduced ? 0 : 1.15} rotationIntensity={0.08} floatIntensity={0.22}>
          {/* Sculptural outer matte charcoal band */}
          <mesh ref={outerRingRef}>
            <torusGeometry args={[1.62, 0.16, 48, 128]} />
            <meshPhysicalMaterial
              color="#1f2127"
              metalness={0.35}
              roughness={0.34}
              clearcoat={0.55}
              clearcoatRoughness={0.22}
            />
          </mesh>

          {/* Warm brushed bronze inner ring */}
          <mesh ref={innerRingRef}>
            <torusGeometry args={[1.08, 0.085, 36, 112]} />
            <meshPhysicalMaterial
              color="#9f6a42"
              metalness={0.78}
              roughness={0.26}
              clearcoat={0.35}
              clearcoatRoughness={0.25}
            />
          </mesh>

          {/* Satin architectural stone core */}
          <mesh ref={sphereRef}>
            <sphereGeometry args={[0.54, 64, 64]} />
            <meshPhysicalMaterial
              color="#e6e2da"
              metalness={0.12}
              roughness={0.28}
              clearcoat={0.4}
              clearcoatRoughness={0.3}
            />
          </mesh>
        </Float>

        <ContactShadows
          position={[0, -2.15, 0]}
          opacity={0.22}
          scale={7}
          blur={2.8}
          far={4.5}
          color="#141518"
        />
      </group>
    </>
  );
}

export default function HeroScene() {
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
        gl={{ antialias: tier.antialias, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? (tier.reduced ? "demand" : "always") : "never"}
        camera={{ fov: 35, position: [0, 0, 7.4] }}
      >
        <SculpturalForm tier={tier} />
      </Canvas>
    </div>
  );
}
