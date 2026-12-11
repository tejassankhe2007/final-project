import React, { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';
import { CommitteeMember } from '@/services/api';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';

interface CommitteeOrbit3DProps {
  members: CommitteeMember[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

class OrbitBoundary extends Component<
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

const OrbitalRing: React.FC<CommitteeOrbit3DProps & { isMobile: boolean }> = ({
  members,
  activeIndex,
  onSelect,
  isMobile,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const shown = members.slice(0, 8);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.16;
  });

  return (
    <group ref={groupRef} scale={isMobile ? 0.85 : 1}>
      <Sphere args={[0.75, 24, 24]}>
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#d97706"
          emissiveIntensity={0.65}
          metalness={0.8}
          roughness={0.25}
        />
      </Sphere>
      <Torus args={[2.3, 0.02, 12, 72]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.45} />
      </Torus>
      {shown.map((m, idx) => {
        const angle = (idx / Math.max(1, shown.length)) * Math.PI * 2;
        const x = Math.cos(angle) * 2.3;
        const z = Math.sin(angle) * 2.3;
        const active = idx === activeIndex % shown.length;
        return (
          <Float key={m.id} speed={1.5} floatIntensity={0.25}>
            <group position={[x, Math.sin(idx) * 0.25, z]}>
              <mesh onClick={() => onSelect(idx)}>
                <icosahedronGeometry args={[active ? 0.24 : 0.16, 0]} />
                <meshStandardMaterial
                  color={active ? '#22d3ee' : '#f59e0b'}
                  emissive={active ? '#06b6d4' : '#b45309'}
                  emissiveIntensity={active ? 1.5 : 0.6}
                />
              </mesh>
              {!isMobile && (
                <Html center distanceFactor={8}>
                  <button
                    type="button"
                    onClick={() => onSelect(idx)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap border backdrop-blur-md ${
                      active
                        ? 'bg-slate-950/90 text-amber-300 border-amber-400'
                        : 'bg-slate-950/70 text-slate-200 border-white/20'
                    }`}
                  >
                    {m.name}
                  </button>
                </Html>
              )}
            </group>
          </Float>
        );
      })}
    </group>
  );
};

/** Interactive 3D Orbital Leadership Ring for the National Core Committee. */
export const CommitteeOrbit3D: React.FC<CommitteeOrbit3DProps> = (props) => {
  const { isMobile, shouldSimplify3D } = useDevicePerformance();

  const fallback = (
    <div className="h-52 rounded-2xl glass-panel p-5 flex flex-col items-center justify-center gap-3 text-center">
      <div className="w-20 h-20 rounded-full bg-amber-500/20 border border-amber-400/50 flex items-center justify-center font-heading font-black text-xs text-amber-300">
        CORE ORBIT
      </div>
      <p className="text-xs text-[var(--text-muted)]">
        {props.members.length} National Core Committee Leaders
      </p>
    </div>
  );

  if (shouldSimplify3D) return fallback;

  return (
    <OrbitBoundary fallback={fallback}>
      <div className="h-64 sm:h-80 w-full rounded-3xl glass-panel overflow-hidden relative">
        <div className="pointer-events-none absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-slate-950/75 border border-amber-400/35 text-[10px] font-semibold text-amber-300">
          3D Executive Orbital Stage
        </div>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.6]}
          camera={{ position: [0, 1.5, 5.2], fov: 46 }}
          gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.8} />
          <pointLight position={[4, 5, 4]} intensity={1.7} color="#fbbf24" />
          <pointLight position={[-4, -3, 3]} intensity={1.2} color="#38bdf8" />
          <OrbitalRing {...props} isMobile={isMobile} />
        </Canvas>
      </div>
    </OrbitBoundary>
  );
};

export default CommitteeOrbit3D;
