import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export interface DevicePerformanceProfile {
  width: number;
  isMobile: boolean;
  isTablet: boolean;
  isTouchDevice: boolean;
  isLowPower: boolean;
  reducedMotion: boolean;
  shouldSimplify3D: boolean;
}

/**
 * Monitors viewport width, coarse pointer (touch), reduced-motion preference,
 * and hardware concurrency/memory to adapt 3D scenes for mobile & low-power devices.
 */
export function useDevicePerformance(): DevicePerformanceProfile {
  const reducedMotion = usePrefersReducedMotion();

  const readState = () => {
    if (typeof window === 'undefined') {
      return {
        width: 1280,
        isTouchDevice: false,
        isLowPower: false,
      };
    }
    const width = window.innerWidth;
    const isTouchDevice =
      typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const cores = nav.hardwareConcurrency ?? 4;
    const mem = nav.deviceMemory ?? 4;
    const isLowPower = cores <= 2 || mem <= 2;
    return { width, isTouchDevice, isLowPower };
  };

  const [state, setState] = useState(readState);

  useEffect(() => {
    const onResize = () => setState(readState());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = state.width < 768;
  const isTablet = state.width >= 768 && state.width < 1024;
  const shouldSimplify3D = reducedMotion || state.isLowPower;

  return {
    width: state.width,
    isMobile,
    isTablet,
    isTouchDevice: state.isTouchDevice,
    isLowPower: state.isLowPower,
    reducedMotion,
    shouldSimplify3D,
  };
}
