import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface ScrollStageProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
  reducedMotion: boolean;
}

const ScrollDrivenSculptures: React.FC<ScrollStageProps> = ({
  scrollProgressRef,
  mouseRef,
  isMobile,
  reducedMotion,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const chromeKnotRef = useRef<THREE.Mesh>(null);
  const blueSphereRef = useRef<THREE.Mesh>(null);
  const orangeTorusRef = useRef<THREE.Mesh>(null);
  const yellowCubeRef = useRef<THREE.Mesh>(null);
  const cyanOctaRef = useRef<THREE.Mesh>(null);
  const lavenderPillRef = useRef<THREE.Mesh>(null);

  const segments = isMobile ? 20 : 40;

  const chromeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#e8eefc',
        metalness: 0.9,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        iridescence: 0.8,
        iridescenceIOR: 1.35,
      }),
    []
  );

  useFrame((state, delta) => {
    const p = scrollProgressRef.current;
    const mx = reducedMotion ? 0 : mouseRef.current.x;
    const my = reducedMotion ? 0 : mouseRef.current.y;
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mx * 0.12,
        Math.min(1, delta * 3.5)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -my * 0.08,
        Math.min(1, delta * 3.5)
      );
    }

    // Keep sculptures framed toward outer viewport margins so they never block central content
    if (chromeKnotRef.current) {
      const targetX = isMobile ? 2.1 : p < 0.5 ? 4.7 : -4.7;
      const targetY = Math.sin(p * Math.PI * 2.5) * 1.4;
      const targetScale = isMobile ? 0.36 : 0.6;

      chromeKnotRef.current.position.x = THREE.MathUtils.lerp(
        chromeKnotRef.current.position.x,
        targetX,
        Math.min(1, delta * 3.5)
      );
      chromeKnotRef.current.position.y = THREE.MathUtils.lerp(
        chromeKnotRef.current.position.y,
        targetY,
        Math.min(1, delta * 3.5)
      );
      chromeKnotRef.current.scale.setScalar(targetScale);

      if (!reducedMotion) {
        chromeKnotRef.current.rotation.x = p * Math.PI * 3 + t * 0.2;
        chromeKnotRef.current.rotation.y = p * Math.PI * 2 + t * 0.25;
      }
    }

    if (blueSphereRef.current) {
      const bx = isMobile ? -2.2 : -4.9 + Math.sin(p * Math.PI * 2) * 0.5;
      const by = 2.0 - p * 3.4;
      blueSphereRef.current.position.x = THREE.MathUtils.lerp(
        blueSphereRef.current.position.x,
        bx,
        Math.min(1, delta * 4)
      );
      blueSphereRef.current.position.y = THREE.MathUtils.lerp(
        blueSphereRef.current.position.y,
        by,
        Math.min(1, delta * 4)
      );
    }

    if (orangeTorusRef.current) {
      const ox = isMobile ? 2.2 : 4.9 - Math.sin(p * Math.PI * 2) * 0.5;
      const oy = -1.6 + Math.cos(p * Math.PI * 2.5) * 1.4;
      orangeTorusRef.current.position.x = THREE.MathUtils.lerp(
        orangeTorusRef.current.position.x,
        ox,
        Math.min(1, delta * 4)
      );
      orangeTorusRef.current.position.y = THREE.MathUtils.lerp(
        orangeTorusRef.current.position.y,
        oy,
        Math.min(1, delta * 4)
      );
      if (!reducedMotion) {
        orangeTorusRef.current.rotation.x = p * 4 + t * 0.3;
        orangeTorusRef.current.rotation.z = p * 3 + t * 0.2;
      }
    }

    if (yellowCubeRef.current) {
      const yx = isMobile ? -2.0 : -4.5 + Math.cos(p * Math.PI * 2) * 0.6;
      const yy = -2.1 + Math.sin(p * Math.PI * 3) * 0.9;
      yellowCubeRef.current.position.x = THREE.MathUtils.lerp(
        yellowCubeRef.current.position.x,
        yx,
        Math.min(1, delta * 4)
      );
      yellowCubeRef.current.position.y = THREE.MathUtils.lerp(
        yellowCubeRef.current.position.y,
        yy,
        Math.min(1, delta * 4)
      );
      if (!reducedMotion) {
        yellowCubeRef.current.rotation.y = p * 5 + t * 0.35;
        yellowCubeRef.current.rotation.x = p * 3 + t * 0.2;
      }
    }

    if (cyanOctaRef.current) {
      const cx = isMobile ? 2.0 : 4.5 - Math.cos(p * Math.PI * 2) * 0.6;
      const cy = 2.2 - Math.sin(p * Math.PI * 2) * 1.2;
      cyanOctaRef.current.position.x = THREE.MathUtils.lerp(
        cyanOctaRef.current.position.x,
        cx,
        Math.min(1, delta * 4)
      );
      cyanOctaRef.current.position.y = THREE.MathUtils.lerp(
        cyanOctaRef.current.position.y,
        cy,
        Math.min(1, delta * 4)
      );
      if (!reducedMotion) {
        cyanOctaRef.current.rotation.y = -t * 0.4 + p * 3;
      }
    }

    if (lavenderPillRef.current) {
      const lx = -5.1 + Math.cos(p * Math.PI * 2) * 0.4;
      const ly = 0.2 + Math.sin(p * Math.PI * 3) * 1.2;
      lavenderPillRef.current.position.x = THREE.MathUtils.lerp(
        lavenderPillRef.current.position.x,
        lx,
        Math.min(1, delta * 4)
      );
      lavenderPillRef.current.position.y = THREE.MathUtils.lerp(
        lavenderPillRef.current.position.y,
        ly,
        Math.min(1, delta * 4)
      );
      if (!reducedMotion) {
        lavenderPillRef.current.rotation.z = p * 3 + t * 0.25;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 6]} intensity={1.35} color="#ffffff" />
      <directionalLight position={[-6, -4, 4]} intensity={0.65} color="#55DDF5" />

      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.35} floatIntensity={0.4}>
        <mesh ref={chromeKnotRef} position={[4.7, 0.8, -2.8]} material={chromeMat}>
          <torusKnotGeometry args={[0.68, 0.22, isMobile ? 48 : 96, isMobile ? 14 : 24]} />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.9} floatIntensity={0.5}>
        <mesh ref={blueSphereRef} position={[-4.9, 1.8, -3.2]} scale={isMobile ? 0.42 : 0.68}>
          <sphereGeometry args={[0.62, segments, segments]} />
          <meshPhysicalMaterial
            color="#2455F5"
            roughness={0.12}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.45}>
        <mesh ref={orangeTorusRef} position={[4.9, -1.5, -3.0]} scale={isMobile ? 0.42 : 0.68}>
          <torusGeometry args={[0.56, 0.24, isMobile ? 16 : 28, isMobile ? 32 : 56]} />
          <meshPhysicalMaterial
            color="#FF7138"
            roughness={0.12}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.45}>
        <RoundedBox
          ref={yellowCubeRef}
          args={[0.8, 0.8, 0.8]}
          radius={0.16}
          smoothness={4}
          position={[-4.5, -2.0, -3.4]}
          scale={isMobile ? 0.42 : 0.65}
        >
          <meshPhysicalMaterial
            color="#FFD84D"
            roughness={0.14}
            metalness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </RoundedBox>
      </Float>

      <Float speed={reducedMotion ? 0 : 2.1} floatIntensity={0.45}>
        <mesh ref={cyanOctaRef} position={[4.5, 2.2, -3.6]} scale={isMobile ? 0.4 : 0.58}>
          <octahedronGeometry args={[0.58, 0]} />
          <meshPhysicalMaterial
            color="#55DDF5"
            roughness={0.1}
            metalness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </Float>

      {!isMobile && (
        <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={0.4}>
          <mesh ref={lavenderPillRef} position={[-5.1, 0.2, -3.8]} scale={0.6}>
            <capsuleGeometry args={[0.3, 0.7, 12, 24]} />
            <meshPhysicalMaterial
              color="#A78BFA"
              roughness={0.12}
              metalness={0.12}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
        </Float>
      )}

      <Environment preset="studio" environmentIntensity={0.6} />
    </group>
  );
};

export const ScrollStage3D: React.FC<ScrollStageProps> = (props) => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none opacity-65"
    >
      <Canvas
        dpr={[1, props.isMobile ? 1.2 : 1.6]}
        camera={{ position: [0, 0, 8.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ScrollDrivenSculptures {...props} />
      </Canvas>
    </div>
  );
};

export default ScrollStage3D;
