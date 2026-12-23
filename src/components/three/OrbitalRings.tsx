import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RingConfig {
  radius: number;
  tube: number;
  color: string;
  speedX: number;
  speedY: number;
  initialTilt: [number, number, number];
  iridescent?: boolean;
}

interface OrbitalRingsProps {
  rings: RingConfig[];
  reducedMotion?: boolean;
  scrollProgressRef?: React.MutableRefObject<number>;
}

export const OrbitalRings: React.FC<OrbitalRingsProps> = ({
  rings,
  reducedMotion = false,
  scrollProgressRef,
}) => {
  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef?.current ?? 0;

    rings.forEach((cfg, idx) => {
      const mesh = ringRefs.current[idx];
      if (!mesh) return;
      mesh.rotation.x = cfg.initialTilt[0] + t * cfg.speedX + p * 2.2;
      mesh.rotation.y = cfg.initialTilt[1] + t * cfg.speedY + p * 3.0;
    });
  });

  return (
    <group>
      {rings.map((cfg, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          rotation={cfg.initialTilt}
        >
          <torusGeometry args={[cfg.radius, cfg.tube, 20, 96]} />
          <meshPhysicalMaterial
            color={cfg.color}
            metalness={cfg.iridescent ? 0.88 : 0.45}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={cfg.iridescent ? 1 : 0.35}
            iridescenceIOR={1.45}
          />
        </mesh>
      ))}
    </group>
  );
};
