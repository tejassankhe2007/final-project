import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ParticleField3D } from '@/components/three/ParticleField3D';

/** Shared layout shell wrapping the 3D particle canvas, navbar, and footer. */
export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative min-h-screen flex flex-col overflow-x-clip">
    <ParticleField3D />
    <Navbar />
    <main className="flex-1 w-full min-w-0">{children}</main>
    <Footer />
  </div>
);
