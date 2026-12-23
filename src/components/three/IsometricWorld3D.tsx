import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface IsometricSceneProps {
  activeColor: string;
  reducedMotion: boolean;
}

const IsometricCluster: React.FC<IsometricSceneProps> = ({ activeColor, reducedMotion }) => {
  const clusterRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!reducedMotion && clusterRef.current) {
      clusterRef.current.rotation.y += delta * 0.22;
    }
    if (!reducedMotion && ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 5]} intensity={1.4} />
      <pointLight position={[-4, 3, -3]} intensity={0.8} color={activeColor} />

      <group ref={clusterRef} rotation={[0.35, -0.6, 0]}>
        {/* Base Isometric Platform */}
        <RoundedBox args={[3.2, 0.35, 3.2]} radius={0.12} smoothness={4} position={[0, -0.8, 0]}>
          <meshPhysicalMaterial color="#171923" roughness={0.25} metalness={0.2} clearcoat={0.6} />
        </RoundedBox>

        {/* Step 1: Electric Blue Block */}
        <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.2}>
          <RoundedBox args={[1.1, 1.1, 1.1]} radius={0.16} smoothness={4} position={[-0.75, 0.05, 0.55]}>
            <meshPhysicalMaterial color="#2455F5" roughness={0.12} clearcoat={1} />
          </RoundedBox>
        </Float>

        {/* Step 2: Vibrant Orange Tall Block */}
        <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.25}>
          <RoundedBox args={[0.95, 1.65, 0.95]} radius={0.16} smoothness={4} position={[0.65, 0.32, -0.45]}>
            <meshPhysicalMaterial color="#FF7138" roughness={0.12} clearcoat={1} />
          </RoundedBox>
        </Float>

        {/* Step 3: Sunshine Yellow Cube */}
        <Float speed={reducedMotion ? 0 : 2.0} floatIntensity={0.3}>
          <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.15} smoothness={4} position={[0.7, -0.1, 0.7]}>
            <meshPhysicalMaterial color="#FFD84D" roughness={0.14} clearcoat={1} />
          </RoundedBox>
        </Float>

        {/* Active Category Floating Sphere */}
        <Float speed={reducedMotion ? 0 : 2.4} floatIntensity={0.45}>
          <mesh position={[-0.55, 1.15, -0.45]}>
            <sphereGeometry args={[0.48, 32, 32]} />
            <meshPhysicalMaterial
              color={activeColor}
              roughness={0.08}
              metalness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>
        </Float>

        {/* Orbiting Liquid Chrome Ring */}
        <mesh ref={ringRef} position={[0, 0.45, 0]} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.08, 24, 64]} />
          <meshPhysicalMaterial
            color="#e2e8f0"
            metalness={0.95}
            roughness={0.06}
            clearcoat={1}
          />
        </mesh>
      </group>

      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      <Environment preset="studio" environmentIntensity={0.7} />
    </>
  );
};

export const IsometricWorld3D: React.FC<IsometricSceneProps> = ({ activeColor, reducedMotion }) => {
  return (
    <div className="w-full h-[300px] sm:h-[360px] rounded-3xl border-[2.5px] border-[#171923] bg-gradient-to-br from-[#F4F5F7] via-[#EEF3FF] to-[#FFF8EC] shadow-[6px_6px_0px_0px_#171923] overflow-hidden relative cursor-grab active:cursor-grabbing">
      <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 border-2 border-[#171923] px-3 py-1 text-[11px] font-mono font-bold text-[#171923]">
        <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: activeColor }} />
        DRAG TO ORBIT 3D WORLD
      </div>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [4.2, 3.2, 4.8], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <IsometricCluster activeColor={activeColor} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
};

export default IsometricWorld3D;
