import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  RefreshCw,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { INITIATIVES_LIST } from '@/data/homepageData';
import { api } from '@/services/api';
import {
  ACTIVE_PEERS,
  MATCHMAKER_STEPS,
  matchInitiativesIds,
  READINESS_QUESTIONS,
} from '@/data/matchmakerData';

/**
 * Page 5.3 — Circle Matchmaker, Timed Readiness Quiz & Live Peer Directory.
 */
export const MatchmakerPage: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'matchmaker' | 'quiz'>('matchmaker');

  // Circle Matchmaker 3-Step State
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<{ profile?: string; priority?: string; commitment?: string }>({});
  const [showMatchResults, setShowMatchResults] = useState(false);

  // Timed Readiness Quiz State
  const [qIndex, setQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSecondsLeft, setQuizSecondsLeft] = useState(90);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Rotating Live Peers
  const [peerOffset, setPeerOffset] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPeerOffset((prev) => (prev + 1) % ACTIVE_PEERS.length);
    }, 7500);
    return () => window.clearInterval(id);
  }, []);

  const currentMatchStep = MATCHMAKER_STEPS[stepIdx];
  const progressPct = showMatchResults ? 100 : Math.round((stepIdx / MATCHMAKER_STEPS.length) * 100);

  const matchedInitiatives = useMemo(() => {
    const ids = matchInitiativesIds(answers.profile || 'student', answers.priority || 'speaking');
    return INITIATIVES_LIST.filter((item) => ids.includes(item.id));
  }, [answers]);

  const handleSelectMatchOption = (val: string) => {
    if (stepIdx === 0) {
      setAnswers((p) => ({ ...p, profile: val }));
      setStepIdx(1);
    } else if (stepIdx === 1) {
      setAnswers((p) => ({ ...p, priority: val }));
      setStepIdx(2);
    } else {
      const updated = { ...answers, commitment: val };
      setAnswers(updated);
      setShowMatchResults(true);
      try {
        window.localStorage.setItem('interactup_last_match', JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
    }
  };

  const resetMatchmaker = () => {
    setAnswers({});
    setStepIdx(0);
    setShowMatchResults(false);
  };

  // Readiness Quiz Score
  const quizScore = useMemo(() => {
    return READINESS_QUESTIONS.reduce((acc, q) => {
      return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [selectedAnswers]);

  const submitReadinessQuiz = () => {
    if (quizSubmitted) return;
    setQuizSubmitted(true);
    try {
      window.localStorage.setItem(
        'interactup_quiz_last_score',
        JSON.stringify({
          score: quizScore,
          total: READINESS_QUESTIONS.length,
          submittedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore
    }
    api
      .submitQuiz({
        quizType: 'readiness-5q',
        score: quizScore,
        total: READINESS_QUESTIONS.length,
        details: { secondsRemaining: quizSecondsLeft },
      })
      .catch(() => {});
  };

  useEffect(() => {
    if (activeMode !== 'quiz' || quizSubmitted) return;
    if (quizSecondsLeft <= 0) {
      submitReadinessQuiz();
      return;
    }
    const timer = window.setTimeout(() => setQuizSecondsLeft((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [activeMode, quizSubmitted, quizSecondsLeft, quizScore]);

  const resetReadinessQuiz = () => {
    setSelectedAnswers({});
    setQIndex(0);
    setQuizSecondsLeft(90);
    setQuizSubmitted(false);
  };

  const visiblePeers = useMemo(() => {
    return [0, 1, 2].map((i) => ACTIVE_PEERS[(peerOffset + i) % ACTIVE_PEERS.length]);
  }, [peerOffset]);

  const currentQuestion = READINESS_QUESTIONS[qIndex];

  return (
    <div className="mx-auto max-w-7xl px-3.5 sm:px-6 py-8 sm:py-12 space-y-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <SectionHeader
          eyebrow="Community Hub • Circle Matches"
          tone="emerald"
          title="Find Your Perfect Circle & Readiness Lab"
          subtitle="Discover your ideal InteractUp initiatives in 3 steps, test your stage readiness with a timed diagnostic quiz, and connect with active peers."
        />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveMode('matchmaker')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              activeMode === 'matchmaker'
                ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white border-cyan-300/50'
                : 'glass-panel text-[var(--text-secondary)]'
            }`}
          >
            Circle Matchmaker (3-Step)
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('quiz')}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              activeMode === 'quiz'
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-cyan-300/50'
                : 'glass-panel text-[var(--text-secondary)]'
            }`}
          >
            Timed Readiness Quiz (5Q)
          </button>
        </div>
      </div>

      {/* Mode 1: 3-Step Circle Matchmaker */}
      {activeMode === 'matchmaker' && (
        <section className="glass-panel-strong rounded-3xl p-5 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-emerald-300 uppercase tracking-wider">
                {showMatchResults ? 'Match Complete' : `Step ${stepIdx + 1} of 3`}
              </span>
              <span className="text-[var(--text-muted)]">{progressPct}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {!showMatchResults ? (
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                {currentMatchStep.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentMatchStep.options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectMatchOption(opt.value)}
                    className="min-h-[56px] text-left p-4 rounded-2xl glass-panel hover:border-emerald-400/60 hover:bg-emerald-500/10 transition-all flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-bold text-sm text-[var(--text-primary)]">{opt.label}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{opt.sub}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0" />
                  </button>
                ))}
              </div>
              {stepIdx > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="min-h-[44px]"
                  onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                  leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                  Previous Question
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <Badge tone="emerald" pulse>
                    Curated Initiatives Match
                  </Badge>
                  <h2 className="text-2xl font-extrabold text-[var(--text-primary)] mt-2">
                    Your Personalized InteractUp Circles
                  </h2>
                </div>
                <Button
                  variant="glass"
                  size="sm"
                  className="min-h-[44px]"
                  onClick={resetMatchmaker}
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                >
                  Restart Quiz
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {matchedInitiatives.map((item) => (
                  <TiltCard3D key={item.id} glowColor={`${item.accent}35`} className="flex flex-col justify-between">
                    <div className="space-y-2">
                      <Badge tone="cyan">{item.cost}</Badge>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">{item.name}</h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[var(--border-glass)] flex flex-wrap gap-2">
                      {item.internalRoute && (
                        <Link to={item.internalRoute}>
                          <Button variant="cyan" size="sm">
                            Open Module
                          </Button>
                        </Link>
                      )}
                      {item.applyUrl && (
                        <a href={item.applyUrl} target="_blank" rel="noreferrer">
                          <Button variant="primary" size="sm" rightIcon={<ExternalLink className="w-3.5 h-3.5" />}>
                            Join Now
                          </Button>
                        </a>
                      )}
                    </div>
                  </TiltCard3D>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Mode 2: Interactive 5-Question Timed Readiness Quiz */}
      {activeMode === 'quiz' && (
        <section className="glass-panel-strong rounded-3xl p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge tone="blue">
                Question {qIndex + 1} / {READINESS_QUESTIONS.length}
              </Badge>
              <Badge tone={quizSecondsLeft <= 20 ? 'rose' : 'cyan'} pulse={!quizSubmitted}>
                <Clock className="w-3.5 h-3.5" /> {quizSecondsLeft}s
              </Badge>
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              Answered: {Object.keys(selectedAnswers).length} / {READINESS_QUESTIONS.length}
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300"
              style={{
                width: `${Math.round(((qIndex + 1) / READINESS_QUESTIONS.length) * 100)}%`,
              }}
            />
          </div>

          {!quizSubmitted ? (
            <div className="space-y-5">
              <h2 className="text-lg sm:text-2xl font-extrabold text-[var(--text-primary)]">
                {currentQuestion.question}
              </h2>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const chosen = selectedAnswers[currentQuestion.id] === idx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setSelectedAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }))
                      }
                      className={`w-full min-h-[48px] text-left p-4 rounded-xl border text-sm font-medium transition-all flex items-center gap-3 ${
                        chosen
                          ? 'bg-blue-600/25 border-cyan-400 text-[var(--text-primary)] shadow-glow-blue'
                          : 'glass-panel text-[var(--text-secondary)] hover:border-blue-400/50'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Button
                  variant="glass"
                  size="sm"
                  className="min-h-[44px]"
                  disabled={qIndex === 0}
                  onClick={() => setQIndex((i) => Math.max(0, i - 1))}
                  leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                  Previous
                </Button>

                {qIndex < READINESS_QUESTIONS.length - 1 ? (
                  <Button
                    variant="primary"
                    size="sm"
                    className="min-h-[44px]"
                    onClick={() => setQIndex((i) => i + 1)}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Next Question
                  </Button>
                ) : (
                  <Button
                    variant="cyan"
                    size="sm"
                    className="min-h-[44px]"
                    onClick={submitReadinessQuiz}
                    leftIcon={<CheckCircle2 className="w-4 h-4" />}
                  >
                    Submit &amp; View Score
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-300">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                      Diagnostic Complete
                    </div>
                    <div className="text-2xl font-black text-[var(--text-primary)]">
                      Score: {quizScore} / {READINESS_QUESTIONS.length} (
                      {Math.round((quizScore / READINESS_QUESTIONS.length) * 100)}%)
                    </div>
                  </div>
                </div>
                <Button
                  variant="glass"
                  size="sm"
                  className="min-h-[44px]"
                  onClick={resetReadinessQuiz}
                  leftIcon={<RefreshCw className="w-4 h-4" />}
                >
                  Retake Quiz
                </Button>
              </div>

              <div className="space-y-3">
                {READINESS_QUESTIONS.map((q, idx) => {
                  const picked = selectedAnswers[q.id];
                  const correct = picked === q.correctIndex;
                  return (
                    <div key={q.id} className="glass-panel rounded-2xl p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--text-muted)]">
                          Q{idx + 1}
                        </span>
                        <Badge tone={correct ? 'emerald' : 'rose'}>
                          {correct ? 'Correct' : 'Needs Review'}
                        </Badge>
                      </div>
                      <div className="font-bold text-sm text-[var(--text-primary)]">{q.question}</div>
                      <p className="text-xs text-cyan-300">{q.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Active Peers Directory */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <Badge tone="cyan" pulse>
              <Users className="w-3.5 h-3.5" /> Active Peers Online Now
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-2">
              Live Co-Ed Peer Builders Directory
            </h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Connect casually with student builders on WhatsApp to discuss upskilling or join a
              weekend table together.
            </p>
          </div>
          <Button
            variant="glass"
            size="sm"
            className="min-h-[44px]"
            onClick={() => setPeerOffset((p) => (p + 1) % ACTIVE_PEERS.length)}
            leftIcon={<Sparkles className="w-4 h-4 text-cyan-400" />}
          >
            Cycle Peers
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visiblePeers.map((peer) => {
            const msg = encodeURIComponent(
              `Hey ${peer.name}! I saw you are active on the InteractUp online matches directory. I'm also upskilling here, let's connect!`
            );
            return (
              <TiltCard3D key={peer.name} className="flex flex-col justify-between h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center font-heading font-black text-slate-950 text-sm">
                      {peer.initials}
                    </div>
                    <Badge tone="emerald" pulse>
                      Active Now
                    </Badge>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{peer.name}</h3>
                    <p className="text-xs font-semibold text-cyan-400">{peer.role}</p>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] italic">“{peer.desc}”</p>
                  <div className="flex flex-wrap gap-1.5">
                    {peer.tags.map((t) => (
                      <Badge key={t} tone="neutral">
                        #{t}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="pt-4 mt-4 border-t border-[var(--border-glass)]">
                  <a
                    href={`https://wa.me/918383848516?text=${msg}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full min-h-[44px]"
                      rightIcon={<ExternalLink className="w-3.5 h-3.5" />}
                    >
                      Send Wave &amp; Connect
                    </Button>
                  </a>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default MatchmakerPage;
