import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';
import { LightingRig } from './LightingRig';

interface IsometricSceneProps {
  activeColor: string;
  reducedMotion: boolean;
}

const IsometricCluster: React.FC<IsometricSceneProps> = ({ activeColor, reducedMotion }) => {
  const clusterRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!reducedMotion && clusterRef.current) {
      clusterRef.current.rotation.y += delta * 0.24;
    }
    if (!reducedMotion && outerRingRef.current) {
      outerRingRef.current.rotation.z = state.clock.elapsedTime * 0.35;
    }
    if (!reducedMotion && innerRingRef.current) {
      innerRingRef.current.rotation.x = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 8, 5]} intensity={1.45} />
      <pointLight position={[-4, 3, -3]} intensity={0.9} color={activeColor} />

      <group ref={clusterRef} rotation={[0.32, -0.55, 0]}>
        {/* Base Isometric Platform */}
        <RoundedBox args={[3.3, 0.32, 3.3]} radius={0.12} smoothness={4} position={[0, -0.95, 0]}>
          <meshPhysicalMaterial color="#171923" roughness={0.22} metalness={0.25} clearcoat={0.7} />
        </RoundedBox>

        {/* Naomi-inspired Stacked 3D Cube Tower */}
        <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={0.16}>
          <RoundedBox args={[1.05, 0.72, 1.05]} radius={0.14} smoothness={4} position={[0, -0.4, 0]}>
            <meshPhysicalMaterial color="#2455F5" roughness={0.1} clearcoat={1} iridescence={0.4} />
          </RoundedBox>
        </Float>
        <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={0.18}>
          <RoundedBox args={[0.88, 0.68, 0.88]} radius={0.14} smoothness={4} position={[0.04, 0.32, -0.02]}>
            <meshPhysicalMaterial color="#FF7138" roughness={0.1} clearcoat={1} />
          </RoundedBox>
        </Float>
        <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.22}>
          <RoundedBox args={[0.72, 0.64, 0.72]} radius={0.14} smoothness={4} position={[-0.03, 1.0, 0.03]}>
            <meshPhysicalMaterial color="#FFD84D" roughness={0.12} clearcoat={1} />
          </RoundedBox>
        </Float>

        {/* Active Category Floating Iridescent Sphere */}
        <Float speed={reducedMotion ? 0 : 2.3} floatIntensity={0.42}>
          <mesh position={[-1.05, 0.65, 0.85]}>
            <sphereGeometry args={[0.42, 32, 32]} />
            <meshPhysicalMaterial
              color={activeColor}
              roughness={0.06}
              metalness={0.2}
              clearcoat={1}
              iridescence={0.9}
              iridescenceIOR={1.45}
            />
          </mesh>
        </Float>

        {/* Cyan Accent Crystal */}
        <Float speed={reducedMotion ? 0 : 2.0} floatIntensity={0.38}>
          <mesh position={[1.05, 0.45, -0.85]}>
            <icosahedronGeometry args={[0.38, 0]} />
            <meshPhysicalMaterial
              color="#55DDF5"
              roughness={0.08}
              metalness={0.3}
              clearcoat={1}
              iridescence={0.85}
            />
          </mesh>
        </Float>

        {/* Dual Orbiting Liquid Chrome Rings */}
        <mesh ref={outerRingRef} position={[0, 0.28, 0]} rotation={[Math.PI / 2.5, 0.22, 0]}>
          <torusGeometry args={[1.75, 0.065, 24, 72]} />
          <meshPhysicalMaterial
            color="#e2e8f0"
            metalness={0.95}
            roughness={0.05}
            clearcoat={1}
            iridescence={0.9}
          />
        </mesh>
        <mesh ref={innerRingRef} position={[0, 0.28, 0]} rotation={[0.4, Math.PI / 3, 0]}>
          <torusGeometry args={[1.38, 0.04, 20, 64]} />
          <meshPhysicalMaterial color={activeColor} metalness={0.7} roughness={0.12} clearcoat={1} />
        </mesh>
      </group>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      <LightingRig accentColor={activeColor} envIntensity={0.75} />
    </>
  );
};

export const IsometricWorld3D: React.FC<IsometricSceneProps> = ({ activeColor, reducedMotion }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '180px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      data-cursor-label="DRAG"
      className="w-full h-[340px] sm:h-[420px] relative cursor-grab active:cursor-grabbing"
    >
      <div className="pointer-events-none absolute top-2 left-2 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 border-2 border-[#171923] px-3 py-1 text-[10px] font-mono font-bold text-[#171923] shadow-[2px_2px_0px_0px_#171923]">
        <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: activeColor }} />
        DRAG TO ORBIT 3D STACK
      </div>
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.4]}
        camera={{ position: [4.2, 3.0, 4.9], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <IsometricCluster activeColor={activeColor} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
};

export default IsometricWorld3D;
