import React, { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';

class Immersion3DBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

const DelhiCampusModel: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.22;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.35;
  });

  const pillars = [
    [1.6, 0, 0],
    [-1.6, 0, 0],
    [0, 0, 1.6],
    [0, 0, -1.6],
  ] as [number, number, number][];

  return (
    <group ref={groupRef} scale={isMobile ? 0.85 : 1}>
      <Sphere args={[0.92, isMobile ? 16 : 28, isMobile ? 16 : 28]}>
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#d97706"
          emissiveIntensity={0.6}
          wireframe
        />
      </Sphere>
      <Torus ref={ringRef} args={[1.65, 0.03, 12, isMobile ? 48 : 80]} rotation={[Math.PI / 2.2, 0, 0]}>
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.75} />
      </Torus>
      {pillars.map((pos, idx) => (
        <Float key={idx} speed={2} floatIntensity={0.3}>
          <mesh position={pos}>
            <boxGeometry args={[0.26, 0.72, 0.26]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#3b82f6' : '#f59e0b'}
              emissive={idx % 2 === 0 ? '#1d4ed8' : '#b45309'}
              emissiveIntensity={0.6}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

/** 3D Architectural Monument & Cohort Hub visual for University Immersion. */
export const ImmersionStage3D: React.FC = () => {
  const { isMobile, shouldSimplify3D } = useDevicePerformance();

  const fallback = (
    <div className="h-52 sm:h-64 rounded-3xl glass-panel flex flex-col items-center justify-center gap-2 text-center p-6">
      <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-500/30 to-blue-600/30 border border-amber-400/50 flex items-center justify-center font-heading font-bold text-xs text-amber-200">
        DELHI HUB
      </div>
      <span className="text-xs text-[var(--text-muted)]">University Immersion • New Delhi</span>
    </div>
  );

  if (shouldSimplify3D) return fallback;

  return (
    <Immersion3DBoundary fallback={fallback}>
      <div className="h-56 sm:h-72 w-full rounded-3xl glass-panel overflow-hidden relative">
        <div className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-slate-950/75 border border-amber-400/35 text-[10px] font-semibold text-amber-300">
          New Delhi Immersion Core
        </div>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.6]}
          camera={{ position: [0, 1.1, 4.6], fov: 44 }}
          gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.8} />
          <pointLight position={[5, 5, 5]} intensity={1.7} color="#fbbf24" />
          <pointLight position={[-5, -2, 3]} intensity={1.3} color="#38bdf8" />
          <DelhiCampusModel isMobile={isMobile} />
        </Canvas>
      </div>
    </Immersion3DBoundary>
  );
};

export default ImmersionStage3D;
