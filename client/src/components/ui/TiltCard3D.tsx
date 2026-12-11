import React, { useRef, useState } from 'react';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';

export interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * Interactive 3D glassmorphic card with cursor-driven perspective tilt
 * and dynamic specular hover lighting (automatically disabled on touch/reduced-motion).
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  glowColor = 'rgba(56, 189, 248, 0.22)',
  maxTilt = 8,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isTouchDevice, shouldSimplify3D } = useDevicePerformance();
  const disableTilt = isTouchDevice || shouldSimplify3D;
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`
    );
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: disableTilt ? undefined : transform,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease',
      }}
      className={`relative min-w-0 overflow-hidden rounded-2xl glass-panel p-5 sm:p-6 will-change-transform ${
        onClick ? 'cursor-pointer' : ''
      } hover:border-cyan-400/40 ${className}`}
    >
      {!disableTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
};
