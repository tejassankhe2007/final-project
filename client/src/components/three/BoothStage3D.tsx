import React, { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';

interface BoothStage3DProps {
  isRecording: boolean;
  audioLevel: number;
}

class Booth3DBoundary extends Component<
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

const AcousticCore: React.FC<{ isRecording: boolean; audioLevel: number; isMobile: boolean }> = ({
  isRecording,
  audioLevel,
  isMobile,
}) => {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const energy = isRecording ? 1 + audioLevel * 0.45 : 1;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (isRecording ? 0.85 : 0.25);
      const s = THREE.MathUtils.lerp(coreRef.current.scale.x, energy, 0.14);
      coreRef.current.scale.set(s, s, s);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * (isRecording ? 1.1 : 0.3);
      ringRef.current.rotation.x = Math.PI / 2.4;
    }
  });

  return (
    <group>
      <Sphere ref={coreRef} args={[1.05, isMobile ? 24 : 42, isMobile ? 24 : 42]}>
        <MeshDistortMaterial
          color={isRecording ? '#06b6d4' : '#3b82f6'}
          emissive={isRecording ? '#22d3ee' : '#6366f1'}
          emissiveIntensity={isRecording ? 0.9 + audioLevel : 0.45}
          distort={isRecording ? 0.35 + audioLevel * 0.3 : 0.18}
          speed={isRecording ? 3.5 : 1.4}
          roughness={0.2}
          metalness={0.75}
        />
      </Sphere>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.72, 0.03, 12, isMobile ? 48 : 84]} />
        <meshBasicMaterial
          color={isRecording ? '#22d3ee' : '#8b5cf6'}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
};

/** 3D Audio-reactive holographic stage for the 30-Second Speaker Booth. */
export const BoothStage3D: React.FC<BoothStage3DProps> = ({ isRecording, audioLevel }) => {
  const { isMobile, shouldSimplify3D } = useDevicePerformance();

  const fallback = (
    <div className="h-44 sm:h-52 rounded-2xl glass-panel flex flex-col items-center justify-center gap-3">
      <div
        className={`w-20 h-20 rounded-full border-2 flex items-center justify-center transition-transform ${
          isRecording
            ? 'border-cyan-400 bg-cyan-500/20 shadow-glow-cyan scale-110'
            : 'border-blue-400/40 bg-blue-500/10'
        }`}
      >
        <span className="font-heading font-bold text-xs text-cyan-300">
          {isRecording ? 'LIVE MIC' : 'READY'}
        </span>
      </div>
    </div>
  );

  if (shouldSimplify3D) return fallback;

  return (
    <Booth3DBoundary fallback={fallback}>
      <div className="h-48 sm:h-60 w-full rounded-2xl glass-panel overflow-hidden relative">
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.6]}
          camera={{ position: [0, 0, 4.4], fov: 45 }}
          gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} />
          <pointLight position={[4, 4, 4]} intensity={1.8} color="#22d3ee" />
          <pointLight position={[-4, -3, 3]} intensity={1.4} color="#7c3aed" />
          <AcousticCore isRecording={isRecording} audioLevel={audioLevel} isMobile={isMobile} />
        </Canvas>
      </div>
    </Booth3DBoundary>
  );
};

export default BoothStage3D;
