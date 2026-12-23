import React from 'react';
import { Environment } from '@react-three/drei';

interface LightingRigProps {
  accentColor?: string;
  envIntensity?: number;
}

export const LightingRig: React.FC<LightingRigProps> = ({
  accentColor = '#55DDF5',
  envIntensity = 0.72,
}) => {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 6]} intensity={1.45} color="#ffffff" />
      <directionalLight position={[-6, -4, 4]} intensity={0.75} color={accentColor} />
      <pointLight position={[0, 4, 4]} intensity={0.65} color="#FFD84D" />
      <Environment preset="studio" environmentIntensity={envIntensity} />
    </>
  );
};
