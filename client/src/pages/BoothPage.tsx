import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Mic, RotateCcw, Shuffle, Sparkles, Square, Type } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LoadingState } from '@/components/ui/StateFeedback';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { api } from '@/services/api';
import {
  BoothEvaluation,
  evaluateBoothSpeech,
  GENZ_TOPICS,
} from '@/utils/speechAnalyzer';

const BoothStage3D = lazy(() => import('@/components/three/BoothStage3D'));

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: unknown) => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: { transcript: string };
    };
  };
}

function playGentleChime(notes: number[]) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, ctx.currentTime + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.11 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.11);
      osc.stop(ctx.currentTime + i * 0.11 + 0.36);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

/**
 * Page 5.1 — InteractUp 30-Second Speaker Booth & Coherence Lab.
 * Supports live microphone + Web Speech API analysis and instant text practice fallback.
 */
export const BoothPage: React.FC = () => {
  const [topic, setTopic] = useState(GENZ_TOPICS[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [audioLevel, setAudioLevel] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [manualText, setManualText] = useState('');
  const [showTextMode, setShowTextMode] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Standby — Ready for 30s Challenge');
  const [evaluation, setEvaluation] = useState<BoothEvaluation | null>(null);

  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const transcriptRef = useRef('');
  const interimRef = useRef('');
  const secondsLeftRef = useRef(30);
  const audibleFramesRef = useRef(0);
  const totalFramesRef = useRef(0);

  const stopMediaStreams = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
  };

  useEffect(() => {
    const draw = () => {
      const canvas = waveCanvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          ctx.fillStyle = '#070b1a';
          ctx.fillRect(0, 0, w, h);
          ctx.lineWidth = 2.5;

          const analyser = analyserRef.current;
          if (isRecording && analyser) {
            const bufLen = analyser.frequencyBinCount;
            const data = new Uint8Array(bufLen);
            analyser.getByteTimeDomainData(data);
            ctx.strokeStyle = 'rgba(34, 211, 238, 0.9)';
            ctx.beginPath();
            const sliceWidth = w / bufLen;
            let x = 0;
            let sumSq = 0;
            for (let i = 0; i < bufLen; i++) {
              const norm = (data[i] - 128) / 128;
              sumSq += norm * norm;
              const y = (data[i] / 128) * (h / 2);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
              x += sliceWidth;
            }
            ctx.lineTo(w, h / 2);
            ctx.stroke();

            const rms = Math.sqrt(sumSq / bufLen);
            totalFramesRef.current += 1;
            if (rms > 0.03) audibleFramesRef.current += 1;
            setAudioLevel(Math.min(1, rms * 4));
          } else {
            ctx.strokeStyle = isRecording ? 'rgba(34, 211, 238, 0.7)' : 'rgba(99, 102, 241, 0.45)';
            ctx.beginPath();
            const amp = isRecording ? 14 : 6;
            const speed = Date.now() * (isRecording ? 0.012 : 0.004);
            ctx.moveTo(0, h / 2);
            for (let x = 0; x < w; x++) {
              ctx.lineTo(x, h / 2 + Math.sin(x * 0.035 + speed) * amp);
            }
            ctx.stroke();
          }
        }
      }
      rafRef.current = window.requestAnimationFrame(draw);
    };
    rafRef.current = window.requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isRecording]);

  useEffect(() => () => stopMediaStreams(), []);

  const finishRecording = () => {
    stopMediaStreams();
    setIsRecording(false);
    setAudioLevel(0);
    setStatusMessage('Analysis Complete');

    const elapsed = Math.max(2, 30 - secondsLeftRef.current);
    const combinedSpeech = `${transcriptRef.current} ${interimRef.current}`.trim();
    const voiceRatio =
      totalFramesRef.current > 0 ? audibleFramesRef.current / totalFramesRef.current : 0;
    const result = evaluateBoothSpeech(combinedSpeech, topic, elapsed, voiceRatio);
    setEvaluation(result);
    playGentleChime(result.fluency >= 60 ? [523, 659, 784] : [330, 293, 261]);
    api
      .submitQuiz({
        quizType: 'speak-booth-30s',
        score: result.fluency,
        total: 100,
        details: { topic, wpm: result.wpm, fillerCount: result.fillerCount },
      })
      .catch(() => {});
  };

  const startChallenge = async () => {
    const nextTopic = GENZ_TOPICS[Math.floor(Math.random() * GENZ_TOPICS.length)];
    setTopic(nextTopic);
    setEvaluation(null);
    setTranscript('');
    setInterimText('');
    transcriptRef.current = '';
    interimRef.current = '';
    secondsLeftRef.current = 30;
    setSecondsLeft(30);
    audibleFramesRef.current = 0;
    totalFramesRef.current = 0;
    setIsRecording(true);
    setStatusMessage('REC: Speech Analysis Live');

    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        analyserRef.current = analyser;
      } catch {
        setStatusMessage('REC: Timer Live (Mic permission unavailable — use Text Mode if needed)');
      }
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';
        rec.onresult = (event) => {
          let finalStr = '';
          let interimStr = '';
          for (let i = 0; i < event.results.length; i++) {
            const text = event.results[i][0]?.transcript || '';
            if (event.results[i].isFinal) finalStr += `${text} `;
            else interimStr += `${text} `;
          }
          transcriptRef.current = finalStr.trim();
          interimRef.current = interimStr.trim();
          setTranscript(transcriptRef.current);
          setInterimText(interimRef.current);
        };
        rec.onerror = () => {};
        rec.start();
        recognitionRef.current = rec;
      } catch {
        // fallback cleanly
      }
    }

    timerRef.current = window.setInterval(() => {
      secondsLeftRef.current -= 1;
      setSecondsLeft(secondsLeftRef.current);
      if (secondsLeftRef.current <= 0) {
        finishRecording();
      }
    }, 1000);
  };

  const evaluateManualSpeech = () => {
    const result = evaluateBoothSpeech(manualText, topic, 25, 1);
    setEvaluation(result);
    setStatusMessage('Text Practice Evaluated');
    playGentleChime(result.fluency >= 60 ? [523, 659, 784] : [330, 293, 261]);
    api
      .submitQuiz({
        quizType: 'speak-booth-text',
        score: result.fluency,
        total: 100,
        details: { topic, wpm: result.wpm, fillerCount: result.fillerCount },
      })
      .catch(() => {});
  };

  const resetAll = () => {
    stopMediaStreams();
    setIsRecording(false);
    setSecondsLeft(30);
    secondsLeftRef.current = 30;
    setAudioLevel(0);
    setTranscript('');
    setInterimText('');
    setEvaluation(null);
    setStatusMessage('Standby — Ready for 30s Challenge');
  };

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Learning Center • Free Diagnostic"
          tone="cyan"
          title="The 30-Second Speaker Booth"
          subtitle="Speak on a surprise InteractUp prompt for 30 seconds. Get instant acoustic telemetry, WPM pacing, filler detection, and semantic anti-parroting coherence feedback."
        />
        <div className="flex flex-wrap gap-2">
          <Button
            variant="glass"
            size="sm"
            className="min-h-[44px]"
            onClick={() => setTopic(GENZ_TOPICS[Math.floor(Math.random() * GENZ_TOPICS.length)])}
            disabled={isRecording}
            leftIcon={<Shuffle className="w-4 h-4 text-cyan-400" />}
          >
            Shuffle Topic
          </Button>
          <Button
            variant={showTextMode ? 'cyan' : 'outline'}
            size="sm"
            className="min-h-[44px]"
            onClick={() => setShowTextMode((v) => !v)}
            leftIcon={<Type className="w-4 h-4" />}
          >
            {showTextMode ? 'Hide Text Mode' : 'Practice Text Mode'}
          </Button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 3D Acoustic Stage + Waveform */}
        <div className="lg:col-span-5 min-w-0 space-y-4">
          <Suspense fallback={<LoadingState label="Initializing 3D Acoustic Stage..." />}>
            <BoothStage3D isRecording={isRecording} audioLevel={audioLevel} />
          </Suspense>

          <div className="glass-panel rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <Badge tone={isRecording ? 'rose' : 'cyan'} pulse={isRecording}>
                {statusMessage}
              </Badge>
              <span className="font-heading font-black text-xl sm:text-2xl text-cyan-300">
                {secondsLeft}s
              </span>
            </div>
            <canvas
              ref={waveCanvasRef}
              width={480}
              height={100}
              className="w-full h-24 rounded-xl border border-[var(--border-glass)] bg-slate-950"
            />
          </div>
        </div>

        {/* Right: Prompt Console, Controls, Live Stream & Scorecard */}
        <div className="lg:col-span-7 min-w-0 space-y-5">
          <div className="glass-panel-strong rounded-3xl p-5 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
              <Sparkles className="w-4 h-4" /> Assigned Impromptu Prompt
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] leading-snug">
              “{topic}”
            </h2>

            <div className="flex flex-wrap gap-3 pt-1">
              {!isRecording ? (
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto min-h-[48px]"
                  onClick={startChallenge}
                  leftIcon={<Mic className="w-4 h-4" />}
                >
                  Start 30s Mic Challenge
                </Button>
              ) : (
                <Button
                  variant="danger"
                  size="lg"
                  className="w-full sm:w-auto min-h-[48px]"
                  onClick={finishRecording}
                  leftIcon={<Square className="w-4 h-4" />}
                >
                  Stop &amp; View Real Score
                </Button>
              )}

              <Button
                variant="glass"
                size="lg"
                className="w-full sm:w-auto min-h-[48px]"
                onClick={resetAll}
                leftIcon={<RotateCcw className="w-4 h-4" />}
              >
                Reset Booth
              </Button>
            </div>

            {(isRecording || transcript || interimText) && (
              <div className="rounded-2xl p-4 bg-slate-950/60 border border-cyan-400/25 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                  Live Speech Transcript
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {transcript || interimText ? (
                    <>
                      <span>{transcript} </span>
                      <span className="text-cyan-300/80 italic">{interimText}</span>
                    </>
                  ) : (
                    'Listening for your voice... Speak clearly on the prompt!'
                  )}
                </p>
              </div>
            )}

            {showTextMode && (
              <div className="rounded-2xl p-4 glass-panel space-y-3">
                <label
                  htmlFor="booth-manual-input"
                  className="block text-xs font-bold uppercase tracking-wider text-violet-300"
                >
                  Silent Environment / Browser Fallback — Type Your 30s Speech
                </label>
                <textarea
                  id="booth-manual-input"
                  rows={4}
                  value={manualText}
                  onChange={(e) => setManualText(e.target.value)}
                  placeholder="Write a 25–45 word argument addressing the prompt above..."
                  className="w-full rounded-xl bg-slate-950/70 border border-[var(--border-glass)] p-3 text-sm text-[var(--text-primary)] focus:outline-none focus:border-cyan-400"
                />
                <div className="flex justify-end">
                  <Button variant="cyan" size="sm" className="min-h-[44px]" onClick={evaluateManualSpeech}>
                    Run Real Coherence Analyzer
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Scorecard */}
          {evaluation && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <TiltCard3D className="p-4 text-center">
                  <div className="text-xs text-[var(--text-muted)]">Fluency</div>
                  <div className="text-2xl font-black text-cyan-300 mt-1">
                    {evaluation.fluency}%
                  </div>
                </TiltCard3D>
                <TiltCard3D className="p-4 text-center">
                  <div className="text-xs text-[var(--text-muted)]">Coherence</div>
                  <div className="mt-1.5">
                    <Badge tone={evaluation.relevanceTone}>{evaluation.relevanceLabel}</Badge>
                  </div>
                </TiltCard3D>
                <TiltCard3D className="p-4 text-center">
                  <div className="text-xs text-[var(--text-muted)]">Pace</div>
                  <div className="text-2xl font-black text-[var(--text-primary)] mt-1">
                    {evaluation.wpm} <span className="text-xs font-semibold">WPM</span>
                  </div>
                </TiltCard3D>
                <TiltCard3D className="p-4 text-center">
                  <div className="text-xs text-[var(--text-muted)]">Fillers</div>
                  <div className="text-2xl font-black text-amber-300 mt-1">
                    {evaluation.fillerCount}
                  </div>
                </TiltCard3D>
              </div>

              <div className="glass-panel-strong rounded-2xl p-5 space-y-3">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {evaluation.feedbackTitle}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {evaluation.feedbackDetail}
                </p>
                <div className="rounded-xl p-3.5 bg-slate-950/60 border border-[var(--border-glass)] text-xs text-[var(--text-muted)]">
                  <strong className="text-[var(--text-primary)]">
                    Captured Transcript ({evaluation.wordCount} words):
                  </strong>{' '}
                  {evaluation.transcript}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BoothPage;
