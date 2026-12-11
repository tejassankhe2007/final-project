import React, { Component, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere } from '@react-three/drei';
import { Brain, ExternalLink, Music2, Sparkles } from 'lucide-react';
import * as THREE from 'three';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';

type WellnessShape = 'calm' | 'focus' | 'energize';

class SoundBoundary extends Component<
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

const WellnessOrb: React.FC<{ mode: WellnessShape; isMobile: boolean }> = ({ mode, isMobile }) => {
  const ref = useRef<THREE.Mesh>(null);
  const color = mode === 'calm' ? '#06b6d4' : mode === 'focus' ? '#7c3aed' : '#f59e0b';

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * (mode === 'energize' ? 0.8 : 0.35);
  });

  return (
    <Sphere ref={ref} args={[1.15, isMobile ? 20 : 40, isMobile ? 20 : 40]}>
      <MeshDistortMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.55}
        distort={mode === 'calm' ? 0.2 : mode === 'focus' ? 0.32 : 0.45}
        speed={mode === 'calm' ? 1.5 : mode === 'focus' ? 2.5 : 4}
        roughness={0.2}
      />
    </Sphere>
  );
};

function playWellnessChime(notes: number[]) {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.07, ctx.currentTime + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.14);
      osc.stop(ctx.currentTime + i * 0.14 + 0.52);
    });
  } catch {
    // ignore
  }
}

const HARD_SKILL_TRACKS = [
  {
    title: 'Financial Modelling & Valuations',
    tag: 'Finance',
    desc: 'Peer-led DCF breakdowns, comparable company analysis, and equity research report clinics.',
  },
  {
    title: 'AI Tools & Applied Workflows',
    tag: 'AI & Automation',
    desc: 'Weekly briefings on practical AI workflows, prompt architectures, and rapid prototyping.',
  },
  {
    title: 'Business Strategy & Casing',
    tag: 'Consulting',
    desc: 'Structured market-entry, pricing, and profitability frameworks practiced in small peer groups.',
  },
];

/**
 * Page 5.8b — Mind Nutrients & 3D Wellness Soundboard (/nutrients).
 */
export const NutrientsPage: React.FC = () => {
  const [mode, setMode] = useState<WellnessShape>('calm');
  const { isMobile, shouldSimplify3D } = useDevicePerformance();

  const triggerMode = (next: WellnessShape, notes: number[]) => {
    setMode(next);
    playWellnessChime(notes);
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Learning Center • Mind Nutrients"
          tone="cyan"
          title="Mind Nutrients & 3D Wellness Soundboard"
          subtitle="Invite-only weekly hard-skills peer network covering valuations, AI updates, and business strategy—paired with a 3D focus & calm stage."
        />
        <a href="https://forms.gle/HPDf9FKAobU9k91t7" target="_blank" rel="noreferrer">
          <Button variant="primary" size="md" className="min-h-[44px]" rightIcon={<ExternalLink className="w-4 h-4" />}>
            Apply to Mind Nutrients
          </Button>
        </a>
      </div>

      {/* 3D Wellness Soundboard */}
      <section className="glass-panel-strong rounded-3xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 min-w-0">
          {shouldSimplify3D ? (
            <div className="h-48 rounded-2xl glass-panel flex items-center justify-center font-heading font-bold text-cyan-300">
              Wellness Mode: {mode.toUpperCase()}
            </div>
          ) : (
            <SoundBoundary
              fallback={
                <div className="h-48 rounded-2xl glass-panel flex items-center justify-center text-cyan-300">
                  Wellness Mode: {mode.toUpperCase()}
                </div>
              }
            >
              <div className="h-56 sm:h-64 rounded-2xl glass-panel overflow-hidden">
                <Canvas dpr={isMobile ? [1, 1.25] : [1, 1.6]} camera={{ position: [0, 0, 4] }}>
                  <ambientLight intensity={0.75} />
                  <pointLight position={[4, 4, 4]} intensity={1.7} color="#38bdf8" />
                  <WellnessOrb mode={mode} isMobile={isMobile} />
                </Canvas>
              </div>
            </SoundBoundary>
          )}
        </div>

        <div className="lg:col-span-7 space-y-5">
          <Badge tone="cyan" pulse>
            <Music2 className="w-3.5 h-3.5" /> Interactive 3D Wellness Soundboard
          </Badge>
          <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
            Pre-Speech Calm &amp; Deep Study Reset
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Tap a resonance mode below to morph the 3D harmonic core and trigger a gentle Web Audio
            chime sequence before stepping onto the speaking stage or case prep.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button
              variant={mode === 'calm' ? 'cyan' : 'glass'}
              size="md"
              className="min-h-[44px]"
              onClick={() => triggerMode('calm', [392, 493.88, 587.33])}
            >
              Calm Breathe Chime
            </Button>
            <Button
              variant={mode === 'focus' ? 'violet' : 'glass'}
              size="md"
              className="min-h-[44px]"
              onClick={() => triggerMode('focus', [440, 554.37, 659.25])}
            >
              Deep Focus Pulse
            </Button>
            <Button
              variant={mode === 'energize' ? 'primary' : 'glass'}
              size="md"
              className="min-h-[44px]"
              onClick={() => triggerMode('energize', [523.25, 659.25, 783.99, 1046.5])}
            >
              Stage Energy Boost
            </Button>
          </div>
        </div>
      </section>

      {/* Hard-Skill Tracks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {HARD_SKILL_TRACKS.map((t) => (
          <TiltCard3D key={t.title} className="space-y-3 h-full">
            <div className="flex items-center justify-between">
              <Badge tone="violet">{t.tag}</Badge>
              <Brain className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">{t.title}</h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{t.desc}</p>
            <div className="pt-2 text-xs text-cyan-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Weekly Invite-Only Peer Briefs
            </div>
          </TiltCard3D>
        ))}
      </div>
    </div>
  );
};

export default NutrientsPage;
