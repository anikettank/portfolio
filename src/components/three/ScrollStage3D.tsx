import React, { useEffect, useRef, useMemo } from 'react';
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
  const orbitalRingRef = useRef<THREE.Mesh>(null);
  const chromeKnotRef = useRef<THREE.Mesh>(null);
  const blueSphereRef = useRef<THREE.Mesh>(null);
  const orangeTorusRef = useRef<THREE.Mesh>(null);
  const yellowCubeRef = useRef<THREE.Mesh>(null);
  const cyanCrystalRef = useRef<THREE.Mesh>(null);
  const holoCapsuleRef = useRef<THREE.Mesh>(null);

  const segments = isMobile ? 20 : 44;

  const chromeMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#e8eefc',
        metalness: 0.94,
        roughness: 0.06,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        iridescence: 1,
        iridescenceIOR: 1.4,
      }),
    []
  );

  const holoMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#A78BFA',
        metalness: 0.35,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        iridescence: 1,
        iridescenceIOR: 1.55,
      }),
    []
  );

  useEffect(() => {
    return () => {
      chromeMat.dispose();
      holoMat.dispose();
    };
  }, [chromeMat, holoMat]);

  useFrame((state, delta) => {
    const p = scrollProgressRef.current; // 0 to 1
    const mx = reducedMotion ? 0 : mouseRef.current.x;
    const my = reducedMotion ? 0 : mouseRef.current.y;
    const t = state.clock.elapsedTime;
    const damp = Math.min(1, delta * 4);

    // 1. Scroll-linked 3D Camera Choreography
    if (!reducedMotion) {
      const camX = Math.sin(p * Math.PI * 2) * (isMobile ? 0.35 : 0.9) + mx * 0.25;
      const camY = Math.cos(p * Math.PI * 2) * 0.45 - my * 0.2;
      const camZ = 8.4 - Math.sin(p * Math.PI) * 0.85;
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, camX, damp);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, camY, damp);
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, camZ, damp);
      state.camera.lookAt(0, 0, 0);
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mx * 0.14 + Math.sin(p * Math.PI) * 0.18,
        damp
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -my * 0.09,
        damp
      );
    }

    // 2. Giant Iridescent Orbital Ring (Taking Shape inspired)
    if (orbitalRingRef.current) {
      const ringScale = isMobile ? 0.72 : 1.0 + Math.sin(p * Math.PI * 2) * 0.14;
      orbitalRingRef.current.scale.setScalar(
        THREE.MathUtils.lerp(orbitalRingRef.current.scale.x, ringScale, damp)
      );
      if (!reducedMotion) {
        orbitalRingRef.current.rotation.x = 1.15 + p * Math.PI * 1.4;
        orbitalRingRef.current.rotation.y = -0.35 + p * Math.PI * 2.2 + t * 0.08;
      }
    }

    // 3. Liquid Chrome TorusKnot — orbits across left/right outer edges per chapter
    if (chromeKnotRef.current) {
      const angle = p * Math.PI * 2.5;
      const targetX = isMobile ? Math.cos(angle) * 2.1 : Math.cos(angle) * 4.9;
      const targetY = Math.sin(angle * 1.3) * 1.7;
      const targetScale = (isMobile ? 0.4 : 0.68) * (0.85 + Math.sin(p * Math.PI * 3) * 0.2);

      chromeKnotRef.current.position.x = THREE.MathUtils.lerp(
        chromeKnotRef.current.position.x,
        targetX,
        damp
      );
      chromeKnotRef.current.position.y = THREE.MathUtils.lerp(
        chromeKnotRef.current.position.y,
        targetY,
        damp
      );
      chromeKnotRef.current.scale.setScalar(
        THREE.MathUtils.lerp(chromeKnotRef.current.scale.x, targetScale, damp)
      );

      if (!reducedMotion) {
        chromeKnotRef.current.rotation.x = p * Math.PI * 4 + t * 0.22;
        chromeKnotRef.current.rotation.y = p * Math.PI * 3 + t * 0.28;
      }
    }

    // 4. Electric Blue Glossy Sphere
    if (blueSphereRef.current) {
      const bx = isMobile ? -2.2 : -5.1 + Math.sin(p * Math.PI * 2) * 0.65;
      const by = 2.2 - p * 4.1;
      const bScale = (isMobile ? 0.44 : 0.72) * (0.85 + Math.cos(p * Math.PI * 2) * 0.18);
      blueSphereRef.current.position.x = THREE.MathUtils.lerp(
        blueSphereRef.current.position.x,
        bx,
        damp
      );
      blueSphereRef.current.position.y = THREE.MathUtils.lerp(
        blueSphereRef.current.position.y,
        by,
        damp
      );
      blueSphereRef.current.scale.setScalar(
        THREE.MathUtils.lerp(blueSphereRef.current.scale.x, bScale, damp)
      );
    }

    // 5. Vibrant Orange Inflated Torus
    if (orangeTorusRef.current) {
      const ox = isMobile ? 2.2 : 5.0 - Math.sin(p * Math.PI * 2) * 0.65;
      const oy = -1.9 + Math.cos(p * Math.PI * 2.5) * 1.6;
      orangeTorusRef.current.position.x = THREE.MathUtils.lerp(
        orangeTorusRef.current.position.x,
        ox,
        damp
      );
      orangeTorusRef.current.position.y = THREE.MathUtils.lerp(
        orangeTorusRef.current.position.y,
        oy,
        damp
      );
      if (!reducedMotion) {
        orangeTorusRef.current.rotation.x = p * 5 + t * 0.35;
        orangeTorusRef.current.rotation.z = p * 3.5 + t * 0.22;
      }
    }

    // 6. Sunshine Yellow Rounded Cube
    if (yellowCubeRef.current) {
      const yx = isMobile ? -2.0 : -4.6 + Math.cos(p * Math.PI * 2.5) * 0.7;
      const yy = -2.2 + Math.sin(p * Math.PI * 3) * 1.2;
      yellowCubeRef.current.position.x = THREE.MathUtils.lerp(
        yellowCubeRef.current.position.x,
        yx,
        damp
      );
      yellowCubeRef.current.position.y = THREE.MathUtils.lerp(
        yellowCubeRef.current.position.y,
        yy,
        damp
      );
      if (!reducedMotion) {
        yellowCubeRef.current.rotation.y = p * 6 + t * 0.38;
        yellowCubeRef.current.rotation.x = p * 4 + t * 0.22;
      }
    }

    // 7. Cyan Faceted Crystal
    if (cyanCrystalRef.current) {
      const cx = isMobile ? 2.0 : 4.6 - Math.cos(p * Math.PI * 2) * 0.7;
      const cy = 2.3 - Math.sin(p * Math.PI * 2) * 1.5;
      cyanCrystalRef.current.position.x = THREE.MathUtils.lerp(
        cyanCrystalRef.current.position.x,
        cx,
        damp
      );
      cyanCrystalRef.current.position.y = THREE.MathUtils.lerp(
        cyanCrystalRef.current.position.y,
        cy,
        damp
      );
      if (!reducedMotion) {
        cyanCrystalRef.current.rotation.y = -t * 0.45 + p * 4;
        cyanCrystalRef.current.rotation.z = p * 2.5;
      }
    }

    // 8. Holographic Iridescent Capsule (ID Studio inspired)
    if (holoCapsuleRef.current) {
      const lx = -5.3 + Math.cos(p * Math.PI * 2) * 0.5;
      const ly = 0.3 + Math.sin(p * Math.PI * 3.2) * 1.4;
      holoCapsuleRef.current.position.x = THREE.MathUtils.lerp(
        holoCapsuleRef.current.position.x,
        lx,
        damp
      );
      holoCapsuleRef.current.position.y = THREE.MathUtils.lerp(
        holoCapsuleRef.current.position.y,
        ly,
        damp
      );
      if (!reducedMotion) {
        holoCapsuleRef.current.rotation.z = p * 4 + t * 0.3;
        holoCapsuleRef.current.rotation.x = p * 2 + t * 0.2;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 6]} intensity={1.4} color="#ffffff" />
      <directionalLight position={[-6, -4, 4]} intensity={0.75} color="#55DDF5" />
      <pointLight position={[0, 4, 4]} intensity={0.65} color="#FFD84D" />

      {/* Giant Subtle Iridescent Orbital Ring */}
      <mesh ref={orbitalRingRef} position={[0, 0, -4.8]}>
        <torusGeometry args={[4.6, 0.024, 18, 120]} />
        <meshPhysicalMaterial
          color="#93C5FD"
          metalness={0.65}
          roughness={0.18}
          iridescence={0.85}
          iridescenceIOR={1.45}
          clearcoat={1}
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Liquid Chrome TorusKnot */}
      <Float speed={reducedMotion ? 0 : 1.7} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh ref={chromeKnotRef} position={[4.9, 0.8, -2.6]} material={chromeMat}>
          <torusKnotGeometry args={[0.7, 0.23, isMobile ? 48 : 112, isMobile ? 16 : 28]} />
        </mesh>
      </Float>

      {/* Electric Blue Glossy Sphere */}
      <Float speed={reducedMotion ? 0 : 1.9} floatIntensity={0.55}>
        <mesh ref={blueSphereRef} position={[-5.1, 2.0, -3.1]} scale={isMobile ? 0.44 : 0.72}>
          <sphereGeometry args={[0.64, segments, segments]} />
          <meshPhysicalMaterial
            color="#2455F5"
            roughness={0.1}
            metalness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.45}
          />
        </mesh>
      </Float>

      {/* Vibrant Orange Inflated Torus */}
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.5}>
        <mesh ref={orangeTorusRef} position={[5.0, -1.7, -2.9]} scale={isMobile ? 0.42 : 0.7}>
          <torusGeometry args={[0.58, 0.25, isMobile ? 16 : 30, isMobile ? 32 : 60]} />
          <meshPhysicalMaterial
            color="#FF7138"
            roughness={0.1}
            metalness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
          />
        </mesh>
      </Float>

      {/* Sunshine Yellow Rounded Cube */}
      <Float speed={reducedMotion ? 0 : 1.8} floatIntensity={0.5}>
        <RoundedBox
          ref={yellowCubeRef}
          args={[0.82, 0.82, 0.82]}
          radius={0.18}
          smoothness={4}
          position={[-4.6, -2.1, -3.3]}
          scale={isMobile ? 0.42 : 0.68}
        >
          <meshPhysicalMaterial
            color="#FFD84D"
            roughness={0.12}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </RoundedBox>
      </Float>

      {/* Cyan Faceted Crystal */}
      <Float speed={reducedMotion ? 0 : 2.1} floatIntensity={0.5}>
        <mesh ref={cyanCrystalRef} position={[4.6, 2.3, -3.5]} scale={isMobile ? 0.4 : 0.62}>
          <icosahedronGeometry args={[0.62, 0]} />
          <meshPhysicalMaterial
            color="#55DDF5"
            roughness={0.08}
            metalness={0.3}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.8}
          />
        </mesh>
      </Float>

      {/* Holographic Iridescent Capsule */}
      {!isMobile && (
        <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={0.45}>
          <mesh ref={holoCapsuleRef} position={[-5.3, 0.3, -3.6]} scale={0.65} material={holoMat}>
            <capsuleGeometry args={[0.32, 0.76, 16, 28]} />
          </mesh>
        </Float>
      )}

      <Environment preset="studio" environmentIntensity={0.68} />
    </group>
  );
};

export const ScrollStage3D: React.FC<ScrollStageProps> = (props) => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none opacity-75"
    >
      <Canvas
        dpr={[1, props.isMobile ? 1.2 : 1.6]}
        camera={{ position: [0, 0, 8.4], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ScrollDrivenSculptures {...props} />
      </Canvas>
    </div>
  );
};

export default ScrollStage3D;
