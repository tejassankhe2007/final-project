import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Line, OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { DIGITAL_CAMPUS_ZONES, CampusZone } from '@/data/campusNav';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';

interface CampusHero3DProps {
  activeZoneId: string;
  onSelectZone: (zone: CampusZone) => void;
}

class SceneErrorBoundary extends Component<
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

const ZONE_POSITIONS: [number, number, number][] = [
  [2.4, 0.85, 0.5],
  [-2.35, 1.05, 0.65],
  [0.2, 2.25, -0.55],
  [2.0, -1.25, -1.0],
  [-2.15, -1.15, -0.75],
  [0.9, 0.35, 2.3],
  [-0.9, -0.4, 2.25],
];

const CampusGlobeNetwork: React.FC<
  CampusHero3DProps & { isMobile: boolean; isTouchDevice: boolean }
> = ({ activeZoneId, onSelectZone, isMobile, isTouchDevice }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const connectionLines = useMemo(() => {
    const origin: [number, number, number] = [0, 0, 0];
    return ZONE_POSITIONS.map((pos, idx) => ({
      points: [origin, pos] as [number, number, number][],
      color: DIGITAL_CAMPUS_ZONES[idx]?.color ?? '#38bdf8',
    }));
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
      if (!isTouchDevice) {
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          state.pointer.y * 0.2,
          0.04
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          -state.pointer.x * 0.1,
          0.04
        );
      }
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.26;
    if (ringBRef.current) ringBRef.current.rotation.x -= delta * 0.2;
  });

  const segments = isMobile ? 16 : 28;
  const ringSegments = isMobile ? 48 : 96;

  return (
    <group ref={groupRef} scale={isMobile ? 0.86 : 1}>
      <Sphere args={[1.38, segments, segments]}>
        <meshStandardMaterial
          color="#1d4ed8"
          emissive="#0ea5e9"
          emissiveIntensity={0.45}
          wireframe
          transparent
          opacity={0.55}
        />
      </Sphere>

      <Sphere args={[1.05, segments, segments]}>
        <meshStandardMaterial
          color="#090d24"
          emissive="#4c1d95"
          emissiveIntensity={0.7}
          roughness={0.25}
          metalness={0.85}
          transparent
          opacity={0.88}
        />
      </Sphere>

      <mesh ref={ringARef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.018, 12, ringSegments]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.65} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 4, -0.4, 0.5]}>
        <torusGeometry args={[2.25, 0.015, 12, ringSegments]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.5} />
      </mesh>

      {connectionLines.map((line, i) => (
        <Line
          key={`link-${i}`}
          points={line.points}
          color={line.color}
          lineWidth={1.3}
          transparent
          opacity={0.45}
        />
      ))}

      {DIGITAL_CAMPUS_ZONES.map((zone, idx) => {
        const pos = ZONE_POSITIONS[idx] ?? [0, 0, 0];
        const isActive = zone.id === activeZoneId;
        return (
          <Float key={zone.id} speed={1.8} rotationIntensity={0.3} floatIntensity={0.35}>
            <group position={pos}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectZone(zone);
                }}
              >
                <octahedronGeometry args={[isActive ? 0.25 : 0.18, 0]} />
                <meshStandardMaterial
                  color={zone.color}
                  emissive={zone.color}
                  emissiveIntensity={isActive ? 1.8 : 0.9}
                  roughness={0.2}
                  metalness={0.7}
                />
              </mesh>
              {!isMobile && (
                <Html center distanceFactor={8} style={{ pointerEvents: 'auto' }}>
                  <button
                    type="button"
                    onClick={() => onSelectZone(zone)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap border backdrop-blur-md transition-all ${
                      isActive
                        ? 'bg-slate-950/90 text-white border-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.65)] scale-110'
                        : 'bg-slate-950/70 text-slate-200 border-white/20 hover:border-cyan-400/60'
                    }`}
                  >
                    {zone.name}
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

/**
 * Interactive 3D Digital Campus globe & 7-zone network scene for the hero.
 * Optimizes geometry, DPR, touch scrolling, and chip selectors for 320px+ mobile viewports.
 */
export const CampusHero3D: React.FC<CampusHero3DProps> = ({ activeZoneId, onSelectZone }) => {
  const { isMobile, isTouchDevice, shouldSimplify3D } = useDevicePerformance();

  const zoneSelectorStrip = (
    <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 px-3 pb-3">
      {DIGITAL_CAMPUS_ZONES.map((z) => {
        const active = z.id === activeZoneId;
        return (
          <button
            key={z.id}
            type="button"
            onClick={() => onSelectZone(z)}
            className={`min-h-[36px] px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
              active
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                : 'bg-slate-950/60 border-[var(--border-glass)] text-[var(--text-secondary)] hover:border-cyan-400/50'
            }`}
          >
            {z.name}
          </button>
        );
      })}
    </div>
  );

  const fallback = (
    <div className="w-full rounded-3xl glass-panel p-5 sm:p-8 flex flex-col items-center justify-center gap-5 text-center">
      <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-blue-500/30 via-violet-500/30 to-cyan-400/30 border border-cyan-400/40 flex items-center justify-center shadow-glow-cyan">
        <span className="font-heading font-extrabold text-xs sm:text-sm text-cyan-200">
          3D CAMPUS
        </span>
      </div>
      {zoneSelectorStrip}
    </div>
  );

  if (shouldSimplify3D) return fallback;

  return (
    <SceneErrorBoundary fallback={fallback}>
      <div className="w-full rounded-3xl glass-panel relative overflow-hidden">
        <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-2.5 py-1 rounded-full bg-slate-950/75 border border-cyan-400/30 text-[10px] sm:text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
          {isMobile ? 'Tap Campus Sector Below' : 'Drag to Orbit • Click Any Campus Node'}
        </div>
        <div className="h-[260px] xs:h-[300px] sm:h-[410px] lg:h-[460px] w-full">
          <Canvas
            dpr={isMobile ? [1, 1.25] : [1, 1.75]}
            camera={{ position: [0, 0.35, isMobile ? 6.8 : 6.2], fov: 46 }}
            gl={{ powerPreference: 'high-performance', antialias: !isMobile }}
          >
            <ambientLight intensity={0.75} />
            <pointLight position={[5, 5, 5]} intensity={1.8} color="#38bdf8" />
            <pointLight position={[-5, -4, 4]} intensity={1.4} color="#8b5cf6" />
            <CampusGlobeNetwork
              activeZoneId={activeZoneId}
              onSelectZone={onSelectZone}
              isMobile={isMobile}
              isTouchDevice={isTouchDevice}
            />
            {!isTouchDevice && <OrbitControls enableZoom={false} enablePan={false} />}
          </Canvas>
        </div>
        {isMobile && <div className="border-t border-[var(--border-glass)] pt-3">{zoneSelectorStrip}</div>}
      </div>
    </SceneErrorBoundary>
  );
};

export default CampusHero3D;
