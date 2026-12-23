import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

interface LightingRigProps {
  accentColor?: string;
  envIntensity?: number;
}

/**
 * Lightweight procedural studio lighting rig (avoids external HDRI fetches & heavy cubemaps).
 */
export const LightingRig: React.FC<LightingRigProps> = ({
  accentColor = '#55DDF5',
  envIntensity = 0.75,
}) => {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 6]} intensity={1.4} color="#ffffff" />
      <directionalLight position={[-6, -4, 4]} intensity={0.75} color={accentColor} />
      <pointLight position={[0, 4, 4]} intensity={0.6} color="#FFD84D" />
      <Environment resolution={64} frames={1} environmentIntensity={envIntensity}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffffff"
          position={[0, 5, 3]}
          scale={[10, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#55DDF5"
          position={[-6, 1, 2]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#FFD84D"
          position={[5, -2, 2]}
          scale={4}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
};
