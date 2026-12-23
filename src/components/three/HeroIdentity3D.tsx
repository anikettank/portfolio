import React, { useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { LightingRig } from './LightingRig';
import { OrbitalRings } from './OrbitalRings';

interface HeroIdentity3DProps {
  reducedMotion: boolean;
  isMobile: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Custom 3D geometric "AT" Monogram built from dimensional Three.js primitives
 * so it renders crisply without external font JSON downloads.
 */
const ATMonogram3D: React.FC<{
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}> = ({ pointerRef, scrollProgressRef, reducedMotion, isMobile }) => {
  const rootRef = useRef<THREE.Group>(null);
  const monogramRef = useRef<THREE.Group>(null);

  const blueMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#2455F5',
        metalness: 0.25,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        iridescence: 0.55,
        iridescenceIOR: 1.38,
      }),
    []
  );

  const yellowMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#FFD84D',
        metalness: 0.15,
        roughness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
      }),
    []
  );

  const orangeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#FF7138',
        metalness: 0.15,
        roughness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
      }),
    []
  );

  const chromeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#eef2ff',
        metalness: 0.94,
        roughness: 0.06,
        clearcoat: 1,
        iridescence: 1,
        iridescenceIOR: 1.45,
      }),
    []
  );

  useEffect(() => {
    return () => {
      blueMat.dispose();
      yellowMat.dispose();
      orangeMat.dispose();
      chromeMat.dispose();
    };
  }, [blueMat, yellowMat, orangeMat, chromeMat]);

  const rings = useMemo(
    () => [
      {
        radius: 1.78,
        tube: 0.045,
        color: '#e2e8f0',
        speedX: 0.18,
        speedY: 0.35,
        initialTilt: [1.1, 0.2, 0.1] as [number, number, number],
        iridescent: true,
      },
      {
        radius: 2.08,
        tube: 0.03,
        color: '#FF7138',
        speedX: -0.14,
        speedY: 0.25,
        initialTilt: [0.5, -0.6, 0.4] as [number, number, number],
        iridescent: false,
      },
      {
        radius: 2.34,
        tube: 0.022,
        color: '#55DDF5',
        speedX: 0.1,
        speedY: -0.22,
        initialTilt: [-0.7, 0.4, -0.2] as [number, number, number],
        iridescent: true,
      },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current;
    const damp = Math.min(1, delta * 5);

    if (rootRef.current) {
      const targetRotY = pointerRef.current.active ? pointerRef.current.x * 0.42 : Math.sin(t * 0.45) * 0.16;
      const targetRotX = pointerRef.current.active ? -pointerRef.current.y * 0.28 : Math.cos(t * 0.35) * 0.08;
      const scrollSpin = Math.min(1, p * 4) * 0.65;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        reducedMotion ? 0 : targetRotY + scrollSpin,
        damp
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        reducedMotion ? 0 : targetRotX,
        damp
      );

      const targetScale = isMobile ? 0.85 : 1 - Math.min(0.18, p * 0.6);
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, damp)
      );
    }

    if (monogramRef.current && !reducedMotion) {
      monogramRef.current.position.y = Math.sin(t * 1.4) * 0.08;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Central 3D AT Monogram */}
      <group ref={monogramRef}>
        {/* Back Glossy Rounded Medallion */}
        <RoundedBox args={[2.25, 2.25, 0.34]} radius={0.38} smoothness={4} position={[0, 0, -0.22]} material={blueMat} />

        {/* Letter "A" (left) in 3D geometry */}
        <group position={[-0.46, 0, 0.12]}>
          {/* Left leg */}
          <RoundedBox
            args={[0.22, 1.18, 0.26]}
            radius={0.07}
            smoothness={4}
            position={[-0.22, 0, 0]}
            rotation={[0, 0, -0.25]}
            material={chromeMat}
          />
          {/* Right leg */}
          <RoundedBox
            args={[0.22, 1.18, 0.26]}
            radius={0.07}
            smoothness={4}
            position={[0.22, 0, 0]}
            rotation={[0, 0, 0.25]}
            material={chromeMat}
          />
          {/* Crossbar */}
          <RoundedBox
            args={[0.56, 0.19, 0.28]}
            radius={0.06}
            smoothness={4}
            position={[0, -0.14, 0.02]}
            material={yellowMat}
          />
        </group>

        {/* Letter "T" (right) in 3D geometry */}
        <group position={[0.48, 0, 0.12]}>
          {/* Top bar */}
          <RoundedBox
            args={[0.88, 0.22, 0.28]}
            radius={0.07}
            smoothness={4}
            position={[0, 0.44, 0]}
            material={yellowMat}
          />
          {/* Vertical stem */}
          <RoundedBox
            args={[0.24, 1.06, 0.26]}
            radius={0.07}
            smoothness={4}
            position={[0, -0.05, 0]}
            material={chromeMat}
          />
        </group>
      </group>

      {/* Orbital Rings System */}
      <OrbitalRings
        rings={rings}
        reducedMotion={reducedMotion}
        scrollProgressRef={scrollProgressRef}
      />

      {/* Floating Decorative 3D Objects around AT */}
      <Float speed={reducedMotion ? 0 : 2.1} floatIntensity={0.4}>
        <mesh position={[-1.65, 1.15, 0.45]} material={orangeMat}>
          <sphereGeometry args={[0.22, 24, 24]} />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.35}>
        <RoundedBox
          args={[0.34, 0.34, 0.34]}
          radius={0.08}
          smoothness={4}
          position={[1.7, -1.05, 0.5]}
          rotation={[0.5, 0.6, 0.2]}
          material={yellowMat}
        />
      </Float>

      <Float speed={reducedMotion ? 0 : 2.3} floatIntensity={0.45}>
        <mesh position={[1.55, 1.25, -0.35]}>
          <icosahedronGeometry args={[0.24, 0]} />
          <meshPhysicalMaterial
            color="#55DDF5"
            roughness={0.08}
            metalness={0.25}
            clearcoat={1}
            iridescence={0.9}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.9} floatIntensity={0.35}>
        <mesh position={[-1.55, -1.15, -0.25]} rotation={[0.8, 0.4, 0]}>
          <torusGeometry args={[0.2, 0.08, 16, 36]} />
          <meshPhysicalMaterial color="#A78BFA" roughness={0.1} clearcoat={1} />
        </mesh>
      </Float>
    </group>
  );
};

export const HeroIdentity3D: React.FC<HeroIdentity3DProps> = ({
  reducedMotion,
  isMobile,
  scrollProgressRef,
}) => {
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full aspect-[4/4.2] rounded-[2rem] border-[3px] border-[#171923] bg-gradient-to-br from-[#EEF3FF] via-[#FFFFFF] to-[#FFF4EE] shadow-[8px_8px_0px_0px_#171923] overflow-hidden"
    >
      {/* Subtle architectural grid inside frame */}
      <div aria-hidden="true" className="absolute inset-0 opacity-45 iso-grid-bg pointer-events-none" />

      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <LightingRig />
        <ATMonogram3D
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Canvas>

      {/* Bottom status pill */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-2xl border-2 border-[#171923] bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow-[3px_3px_0px_0px_#171923]">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
          <span className="font-mono text-xs font-bold text-[#171923]">
            3D IDENTITY • INTERACTIVE
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-[#2455F5]">MOVE POINTER</span>
      </div>
    </div>
  );
};

export default HeroIdentity3D;
