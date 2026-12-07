import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { TelemetryMode, useTelemetryMode } from '../context/TelemetryContext';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

const CosmicParticles: React.FC<{
  count?: number;
  spread?: number;
  size?: number;
  speed?: number;
  reducedMotion: boolean;
}> = ({ count = 1400, spread = 34, size = 0.065, speed = 0.016, reducedMotion }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#E2E8F0'),
      new THREE.Color('#00E5FF'),
      new THREE.Color('#3B82F6'),
      new THREE.Color('#7C3AED'),
    ];

    for (let i = 0; i < count; i++) {
      const r = 9 + Math.random() * spread;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 8;

      const c = palette[Math.random() < 0.7 ? 0 : Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count, spread]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y += delta * speed;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.06,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

const OrbitalProbe: React.FC<{ reducedMotion: boolean; mode: TelemetryMode }> = ({
  reducedMotion,
  mode,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Group>(null);
  const ringMidRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const beaconMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const satelliteOrbitRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const vaneAngles = useMemo(() => [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2], []);

  const speedMultiplier = mode === 'overdrive' ? 2.4 : mode === 'stealth' ? 0.45 : 1.0;
  const accentColor = mode === 'overdrive' ? '#00E5FF' : mode === 'stealth' ? '#2563EB' : '#00E5FF';
  const secondaryColor = mode === 'overdrive' ? '#A78BFA' : mode === 'stealth' ? '#1E3A8A' : '#7C3AED';

  useFrame((state, delta) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetX =
        progress < 0.2
          ? THREE.MathUtils.lerp(1.9, -2.1, progress / 0.2)
          : progress < 0.55
            ? THREE.MathUtils.lerp(-2.1, 2.25, (progress - 0.2) / 0.35)
            : progress < 0.82
              ? THREE.MathUtils.lerp(2.25, -1.85, (progress - 0.55) / 0.27)
              : THREE.MathUtils.lerp(-1.85, 0.0, (progress - 0.82) / 0.18);

      const targetY =
        progress < 0.25
          ? THREE.MathUtils.lerp(0.08, 0.38, progress / 0.25)
          : THREE.MathUtils.lerp(0.38, -0.14, (progress - 0.25) / 0.75);

      const targetZ =
        progress < 0.2
          ? THREE.MathUtils.lerp(0, -1.35, progress / 0.2)
          : progress > 0.85
            ? THREE.MathUtils.lerp(-1.35, -0.35, (progress - 0.85) / 0.15)
            : -1.35;

      const isMobile = state.size.width < 768;
      const responsiveX = isMobile ? targetX * 0.25 : targetX;
      const responsiveScale = isMobile ? 0.7 : 1.0;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, responsiveX, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY + (reducedMotion ? 0 : Math.sin(t * 0.85) * 0.12),
        0.05
      );
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.05);
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, responsiveScale, 0.08)
      );

      if (!reducedMotion) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          state.pointer.x * 0.36 + progress * Math.PI * 1.45,
          0.045
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          -state.pointer.y * 0.22 + 0.22,
          0.045
        );
      }
    }

    if (!reducedMotion) {
      if (ringOuterRef.current) {
        ringOuterRef.current.rotation.z += delta * 0.22 * speedMultiplier;
        ringOuterRef.current.rotation.x = Math.sin(t * 0.35) * 0.16 + 0.55;
      }
      if (ringMidRef.current) {
        ringMidRef.current.rotation.z -= delta * 0.34 * speedMultiplier;
        ringMidRef.current.rotation.y += delta * 0.18 * speedMultiplier;
      }
      if (ringInnerRef.current) {
        ringInnerRef.current.rotation.x += delta * 0.42 * speedMultiplier;
      }
      if (coreMeshRef.current) {
        coreMeshRef.current.rotation.y += delta * 0.28 * speedMultiplier;
      }
      if (satelliteOrbitRef.current) {
        satelliteOrbitRef.current.rotation.z += delta * 0.65 * speedMultiplier;
      }
      if (beaconMatRef.current) {
        beaconMatRef.current.opacity =
          mode === 'stealth' ? 0.28 : 0.58 + Math.sin(t * 2.8) * 0.25;
      }
    }

    if (!reducedMotion) {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.48, 0.035);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, state.pointer.y * 0.3, 0.035);
      camera.lookAt(0, 0, -1);
    }
  });

  return (
    <group ref={groupRef} position={[1.9, 0.08, 0]}>
      <mesh ref={coreMeshRef}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshPhysicalMaterial
          color="#0B1324"
          metalness={0.94}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.12}
          emissive="#091529"
          emissiveIntensity={mode === 'overdrive' ? 0.95 : 0.55}
        />
      </mesh>

      <mesh scale={1.06}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial
          color={accentColor}
          wireframe
          transparent
          opacity={mode === 'stealth' ? 0.16 : 0.32}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.025, 16, 90]} />
        <meshBasicMaterial ref={beaconMatRef} color={accentColor} transparent opacity={0.78} />
      </mesh>

      {vaneAngles.map((angle, idx) => (
        <group key={idx} rotation={[0, angle, 0]}>
          <mesh position={[1.46, 0, 0]} rotation={[0.18, 0, 0]}>
            <boxGeometry args={[0.58, 0.04, 0.24]} />
            <meshPhysicalMaterial
              color="#1E293B"
              metalness={0.92}
              roughness={0.18}
              clearcoat={0.8}
            />
          </mesh>
          <mesh position={[1.78, 0, 0]}>
            <sphereGeometry args={[0.036, 12, 12]} />
            <meshBasicMaterial color={idx % 2 === 0 ? accentColor : secondaryColor} />
          </mesh>
        </group>
      ))}

      <group ref={ringOuterRef} rotation={[0.55, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[2.16, 0.024, 16, 120]} />
          <meshPhysicalMaterial
            color="#38BDF8"
            metalness={0.9}
            roughness={0.12}
            clearcoat={1}
            emissive={accentColor}
            emissiveIntensity={mode === 'overdrive' ? 0.65 : mode === 'stealth' ? 0.12 : 0.35}
          />
        </mesh>
        <group ref={satelliteOrbitRef}>
          <mesh position={[2.16, 0, 0]}>
            <octahedronGeometry args={[0.065, 0]} />
            <meshBasicMaterial color={accentColor} />
          </mesh>
          <mesh position={[-2.16, 0, 0]}>
            <octahedronGeometry args={[0.055, 0]} />
            <meshBasicMaterial color={secondaryColor} />
          </mesh>
        </group>
      </group>

      <mesh ref={ringMidRef} rotation={[-0.75, 0.4, 0]}>
        <torusGeometry args={[1.72, 0.019, 16, 100]} />
        <meshPhysicalMaterial
          color="#2563EB"
          metalness={0.86}
          roughness={0.18}
          clearcoat={0.8}
          emissive="#2563EB"
          emissiveIntensity={mode === 'overdrive' ? 0.75 : 0.42}
        />
      </mesh>

      <mesh ref={ringInnerRef} rotation={[1.1, -0.35, 0]}>
        <torusGeometry args={[1.4, 0.014, 12, 80]} />
        <meshBasicMaterial
          color={secondaryColor}
          transparent
          opacity={mode === 'stealth' ? 0.32 : 0.68}
        />
      </mesh>
    </group>
  );
};

const FallbackBackdrop: React.FC = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#05070B]">
    <div
      className="absolute inset-0 opacity-70"
      style={{
        background:
          'radial-gradient(circle at 75% 30%, rgba(0, 229, 255, 0.14), transparent 45%), radial-gradient(circle at 20% 75%, rgba(37, 99, 235, 0.15), transparent 50%), radial-gradient(circle at 60% 85%, rgba(124, 58, 237, 0.1), transparent 40%)',
      }}
    />
    <div className="bg-telemetry-grid absolute inset-0" />
  </div>
);

export const SpaceTelemetryScene: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const { mode } = useTelemetryMode();
  const [webglReady, setWebglReady] = useState<boolean>(true);

  useEffect(() => {
    setWebglReady(detectWebGL());
  }, []);

  if (!webglReady) {
    return <FallbackBackdrop />;
  }

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 bg-[#05070B]" aria-hidden="true">
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: mode === 'stealth' ? 0.45 : mode === 'overdrive' ? 1 : 0.8,
          background:
            'radial-gradient(ellipse 65% 50% at 78% 26%, rgba(0, 229, 255, 0.11), transparent 70%), radial-gradient(ellipse 55% 45% at 15% 70%, rgba(37, 99, 235, 0.13), transparent 70%), radial-gradient(ellipse 40% 35% at 62% 85%, rgba(124, 58, 237, 0.09), transparent 70%)',
        }}
      />

      <WebGLErrorBoundary fallback={<FallbackBackdrop />}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 46 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <fog attach="fog" args={['#05070B', 10, 40]} />
          <ambientLight intensity={0.45} />
          <directionalLight position={[6, 5, 5]} intensity={1.9} color="#E0F2FE" />
          <pointLight
            position={[-5, -3, 3]}
            intensity={mode === 'overdrive' ? 3.6 : 2.5}
            color="#00E5FF"
            distance={18}
          />
          <pointLight
            position={[4, -4, 1]}
            intensity={mode === 'overdrive' ? 2.5 : 1.7}
            color="#7C3AED"
            distance={15}
          />
          <pointLight position={[0, 4, -2]} intensity={1.5} color="#2563EB" distance={15} />

          <CosmicParticles
            count={1400}
            spread={34}
            size={0.075}
            speed={mode === 'overdrive' ? 0.036 : 0.015}
            reducedMotion={reducedMotion}
          />
          <CosmicParticles
            count={650}
            spread={18}
            size={0.045}
            speed={mode === 'overdrive' ? 0.05 : 0.024}
            reducedMotion={reducedMotion}
          />
          <OrbitalProbe reducedMotion={reducedMotion} mode={mode} />
        </Canvas>
      </WebGLErrorBoundary>

      <div className="bg-telemetry-grid absolute inset-0 opacity-65" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 48%, rgba(5, 7, 11, 0.72) 100%)',
        }}
      />
    </div>
  );
};
