import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';

class WebGLBoundary extends Component<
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

const ConstellationPoints: React.FC<{ count: number; enablePointer: boolean }> = ({
  count,
  enablePointer,
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#3b82f6'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#7c3aed'),
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    if (enablePointer) {
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        state.pointer.y * 0.12,
        0.04
      );
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        -state.pointer.x * 0.08,
        0.04
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

/**
 * Ambient 3D WebGL particle constellation background.
 * Scales particle density for mobile/tablet and skips WebGL on low-power
 * or reduced-motion devices.
 */
export const ParticleField3D: React.FC = () => {
  const { isMobile, isTablet, isTouchDevice, shouldSimplify3D } = useDevicePerformance();
  const particleCount = isMobile ? 90 : isTablet ? 180 : 340;

  const fallback = (
    <div className="fixed inset-0 -z-10 campus-grid-bg opacity-60 pointer-events-none" />
  );

  if (shouldSimplify3D) {
    return fallback;
  }

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <div className="absolute inset-0 campus-grid-bg opacity-50" />
      <WebGLBoundary fallback={fallback}>
        <Canvas
          dpr={isMobile ? [1, 1.15] : [1, 1.5]}
          camera={{ position: [0, 0, 8], fov: 55 }}
          gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        >
          <ConstellationPoints count={particleCount} enablePointer={!isTouchDevice} />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
};
