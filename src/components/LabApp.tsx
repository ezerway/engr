import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Download,
  Library,
  List,
  RotateCcw,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BOOKS,
  getBookCompletedCount,
  getBookStageCount,
} from '@/data/books';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BookLibrary } from '@/components/BookLibrary';
import { CircuitSchematic } from '@/components/CircuitSchematic';
import { OscilloscopeBench } from '@/components/OscilloscopeBench';
import { HandbookDialog } from '@/components/HandbookDialog';
import { cn } from '@/lib/utils';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const STORAGE_KEY = 'ee_lab_full_mucluc_v1';
const LETTERS = ['A', 'B', 'C', 'D'];

interface SavedProgress {
  completed: Record<string, boolean>;
  score: number;
  activeBookId?: string;
}

function getTierBadgeClass(tier: number) {
  switch (tier) {
    case 1:
      return 'border-sky-500/35 bg-sky-500/10 text-sky-300';
    case 2:
      return 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300';
    case 3:
      return 'border-amber-500/35 bg-amber-500/10 text-amber-300';
    default:
      return 'border-rose-500/35 bg-rose-500/10 text-rose-300';
  }
}

export function LabApp() {
  const firstAvailableBook = BOOKS.find((b) => b.status === 'available') ?? BOOKS[0];

  const [view, setView] = useState<'library' | 'lab'>('library');
  const [activeBookId, setActiveBookId] = useState<string>(firstAvailableBook.id);
  const [chapIdx, setChapIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [handbookOpen, setHandbookOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<'mission' | 'bench'>('mission');
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const activeBook =
    BOOKS.find((b) => b.id === activeBookId && b.status === 'available') ??
    firstAvailableBook;

  const chapter = activeBook.chapters[chapIdx] ?? activeBook.chapters[0];
  const stage = chapter.stages[stageIdx] ?? chapter.stages[0];

  const [sliderVal, setSliderVal] = useState<number>(stage.sliderDefault);

  // Hydrate from localStorage on client
  useEffect(() => {
    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => setInstallPrompt(null);

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    try {
      const saved: SavedProgress | null = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        setCompleted(saved.completed || {});
        setScore(saved.score || 0);
        if (
          saved.activeBookId &&
          BOOKS.some((b) => b.id === saved.activeBookId && b.status === 'available')
        ) {
          setActiveBookId(saved.activeBookId);
        }
      }
    } catch {
      // ignore storage errors
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const persistProgress = (
    nextCompleted: Record<string, boolean>,
    nextScore: number,
    nextBookId = activeBookId
  ) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completed: nextCompleted,
          score: nextScore,
          activeBookId: nextBookId,
        })
      );
    } catch {
      // ignore storage errors
    }
  };

  // Reset question state and slider when changing book/chapter/stage
  useEffect(() => {
    setChosenOption(null);
    setSliderVal(stage.sliderDefault);
  }, [activeBook.id, chapIdx, stageIdx, stage.sliderDefault]);

  const availableBooks = BOOKS.filter((b) => b.status === 'available');
  const bookTotalStages = getBookStageCount(activeBook);
  const bookDoneCount = getBookCompletedCount(activeBook, completed);

  const handleOpenBook = (bookId: string) => {
    const target = BOOKS.find((b) => b.id === bookId && b.status === 'available');
    if (!target) return;
    setActiveBookId(target.id);
    setChapIdx(0);
    setStageIdx(0);
    setMobilePanel('mission');
    setView('lab');
    persistProgress(completed, score, target.id);
  };

  const handleSelectChapter = (idx: number) => {
    setChapIdx(idx);
    setStageIdx(0);
    setMobilePanel('mission');
    setChaptersOpen(false);
  };

  const handleSelectOption = (idx: number) => {
    if (chosenOption !== null) return;
    setChosenOption(idx);

    if (idx === stage.correct && !completed[stage.id]) {
      const nextCompleted = { ...completed, [stage.id]: true };
      const nextScore = score + stage.tier * 100;
      setCompleted(nextCompleted);
      setScore(nextScore);
      persistProgress(nextCompleted, nextScore);
    }
  };

  const handleRetry = () => {
    setChosenOption(null);
    setSliderVal(stage.sliderDefault);
  };

  const handleNext = () => {
    setMobilePanel('mission');
    if (stageIdx + 1 < chapter.stages.length) {
      setStageIdx(stageIdx + 1);
    } else if (chapIdx + 1 < activeBook.chapters.length) {
      setChapIdx(chapIdx + 1);
      setStageIdx(0);
    } else {
      setChapIdx(0);
      setStageIdx(0);
    }
  };

  const handleReset = () => {
    setCompleted({});
    setScore(0);
    setChosenOption(null);
    persistProgress({}, 0);
  };

  const isAnswered = chosenOption !== null;
  const isCorrect = chosenOption === stage.correct;

  const renderChapterList = () => (
    <div className="space-y-1">
      {activeBook.chapters.map((chap, idx) => {
        const chapDone = chap.stages.filter((s) => completed[s.id]).length;
        const pct = Math.round((chapDone / chap.stages.length) * 100);
        const isActive = idx === chapIdx;
        const isBoss = Boolean(chap.isBoss);

        return (
          <button
            key={chap.id}
            type="button"
            onClick={() => handleSelectChapter(idx)}
            className={cn(
              'w-full cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors',
              isActive
                ? isBoss
                  ? 'border-amber-400/60 bg-amber-500/12'
                  : 'border-sky-400/60 bg-sky-500/12'
                : 'border-transparent hover:border-border/70 hover:bg-secondary/50'
            )}
          >
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span
                className={cn(
                  'inline-flex items-center gap-1 font-mono font-semibold',
                  isBoss ? 'text-amber-400' : isActive ? 'text-sky-400' : 'text-muted-foreground'
                )}
              >
                {isBoss && <Trophy className="size-3" />}
                {chap.code}
              </span>
              <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                {chapDone}/{chap.stages.length}
              </span>
            </div>
            <div
              className={cn(
                'mt-0.5 line-clamp-1 text-xs font-semibold',
                isActive ? 'text-foreground' : 'text-foreground/85'
              )}
            >
              {chap.title}
            </div>
            <Progress value={pct} className="mt-2 h-1" />
          </button>
        );
      })}
    </div>
  );

  const renderTocList = () => (
    <div className="space-y-1.5">
      {chapter.toc.map((t) => (
        <div
          key={`${t.sec}-${t.page}`}
          className="flex items-start justify-between gap-2 rounded-lg bg-secondary/35 px-2.5 py-1.5 text-[11px]"
        >
          <span className="leading-snug text-foreground/85">
            <span className="font-mono text-sky-400">{t.sec}</span> {t.name}
          </span>
          <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
            Tr.{t.page}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Slim Single-Row Sticky Header */}
      <header className="sticky top-0 z-40 h-14 border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6">
          {/* Left: Brand + Desktop Navigation */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setView('library')}
              className="flex shrink-0 cursor-pointer items-center gap-2 text-left transition-opacity hover:opacity-85"
            >
              <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-emerald-500 text-slate-950">
                <Cpu className="size-4" />
              </div>
              <span className="text-sm font-bold tracking-tight text-foreground">
                EE-LAB
              </span>
            </button>

            {/* Desktop View Switcher */}
            <nav className="hidden items-center rounded-lg border border-border/80 bg-card/70 p-0.5 sm:flex">
              <button
                type="button"
                onClick={() => setView('library')}
                className={cn(
                  'flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  view === 'library'
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Library className="size-3.5" />
                Thư viện
              </button>
              <button
                type="button"
                onClick={() => setView('lab')}
                className={cn(
                  'flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                  view === 'lab'
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Activity className="size-3.5" />
                Phòng Lab
              </button>
            </nav>

            {/* Desktop Book Switcher (Lab only) */}
            {view === 'lab' && (
              <div className="hidden lg:block">
                <Select
                  value={activeBook.id}
                  onValueChange={(val) => {
                    if (val) handleOpenBook(val);
                  }}
                >
                  <SelectTrigger className="h-8 w-[240px] border-border/80 bg-card/70 text-xs font-medium">
                    <SelectValue>
                      <span className="font-mono text-sky-400">{activeBook.code}</span>
                      <span className="truncate">{activeBook.title}</span>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {availableBooks.map((b) => (
                      <SelectItem key={b.id} value={b.id} className="text-xs">
                        <span className="font-mono text-sky-400">{b.code}</span>
                        <span className="truncate">{b.title}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Right: Compact XP & Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {installPrompt && (
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  await installPrompt.prompt();
                  const { outcome } = await installPrompt.userChoice;
                  if (outcome === 'accepted') setInstallPrompt(null);
                }}
                className="h-8 border-sky-500/40 bg-sky-500/15 px-2.5 text-xs text-sky-300 hover:bg-sky-500/25"
              >
                <Download className="size-3.5" />
                <span className="hidden sm:inline">Cài app</span>
              </Button>
            )}

            <div className="flex items-center gap-1 rounded-full border border-border/80 bg-card/70 px-2.5 py-1 text-xs font-semibold">
              <Zap className="size-3.5 text-amber-400" />
              <span className="font-mono tabular-nums text-foreground">{score}</span>
              <span className="hidden text-[11px] text-muted-foreground sm:inline">XP</span>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setHandbookOpen(true)}
              className="hidden h-8 border-border/80 bg-card/70 px-2.5 text-xs sm:inline-flex"
            >
              <BookOpen className="size-3.5 text-sky-400" />
              Sổ tay
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={handleReset}
              title="Đặt lại tiến độ"
              aria-label="Đặt lại tiến độ"
              className="size-8 text-muted-foreground hover:text-rose-400"
            >
              <RotateCcw className="size-3.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {view === 'library' ? (
        <BookLibrary
          books={BOOKS}
          activeBookId={activeBook.id}
          completed={completed}
          onSelectBook={handleOpenBook}
        />
      ) : (
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 py-4 pb-24 sm:px-6 sm:py-5 sm:pb-8">
          {/* Compact Mobile / Tablet Book & Chapter Trigger Bar */}
          <div className="flex items-center justify-between gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-xl border border-border/80 bg-card/75 px-3 py-2 text-left transition-colors active:bg-secondary"
            >
              <div className="flex min-w-0 items-center gap-2">
                <List className="size-4 shrink-0 text-sky-400" />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-foreground">
                    {chapter.code}: {chapter.title}
                  </div>
                  <div className="truncate text-[11px] text-muted-foreground">
                    {activeBook.code} • {activeBook.title}
                  </div>
                </div>
              </div>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
            </button>

            <div className="shrink-0 rounded-xl border border-border/80 bg-card/75 px-2.5 py-2 text-center font-mono text-xs font-semibold tabular-nums text-emerald-400">
              {bookDoneCount}/{bookTotalStages}
            </div>
          </div>

          {/* 2-Column Minimal Lab Layout */}
          <main className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-[260px_1fr]">
            {/* Desktop Sticky Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-[76px] flex max-h-[calc(100dvh-96px)] flex-col gap-4">
                <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/70 p-3">
                  <div className="mb-2.5 flex shrink-0 items-center justify-between px-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Bài học ({activeBook.chapters.length})
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-emerald-400">
                      {bookDoneCount}/{bookTotalStages}
                    </span>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
                    {renderChapterList()}
                  </div>
                </div>

                <div className="flex max-h-[34%] min-h-[150px] shrink-0 flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/70 p-3">
                  <div className="mb-2 flex shrink-0 items-center justify-between px-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Mục lục
                    </span>
                    <span className="font-mono text-[10px] text-sky-400">{chapter.pages}</span>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
                    {renderTocList()}
                  </div>
                </div>
              </div>
            </aside>

            {/* Workspace Column */}
            <section className="min-w-0 space-y-4">
              {/* Stage Pills Strip + Mobile Panel Switcher */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  {chapter.stages.map((s, idx) => {
                    const isDone = Boolean(completed[s.id]);
                    const isAct = idx === stageIdx;
                    const shortLabel = s.tierName.split('•')[1]?.trim() || s.tierName;

                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setStageIdx(idx)}
                        className={cn(
                          'shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                          isAct
                            ? 'border-sky-400/70 bg-sky-500 text-slate-950 font-semibold'
                            : isDone
                              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                              : 'border-border/80 bg-card/70 text-muted-foreground hover:text-foreground'
                        )}
                      >
                        {isDone ? '✓' : `${idx + 1}.`} {shortLabel}
                      </button>
                    );
                  })}
                </div>

                {/* Mobile/Tablet Panel Switcher (< xl) */}
                <div className="grid grid-cols-2 rounded-xl border border-border/80 bg-card/75 p-1 xl:hidden">
                  <button
                    type="button"
                    onClick={() => setMobilePanel('mission')}
                    className={cn(
                      'cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition-colors',
                      mobilePanel === 'mission'
                        ? 'bg-secondary text-foreground'
                        : 'text-muted-foreground'
                    )}
                  >
                    Nhiệm vụ
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobilePanel('bench')}
                    className={cn(
                      'flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors',
                      mobilePanel === 'bench'
                        ? 'bg-secondary text-emerald-300'
                        : 'text-muted-foreground'
                    )}
                  >
                    <Activity className="size-3.5" />
                    Bàn đo &amp; Mạch
                  </button>
                </div>
              </div>

              {/* Mission + Bench Split (Side-by-side on xl, Tabbed on < xl) */}
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {/* Mission & Quiz Panel */}
                <div
                  className={cn(
                    'rounded-2xl border border-border/80 bg-card/80 p-4 sm:p-5',
                    mobilePanel !== 'mission' && 'hidden xl:block'
                  )}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className={cn('text-[11px] font-medium', getTierBadgeClass(stage.tier))}
                    >
                      {stage.tierName}
                    </Badge>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {stage.sectionRef}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-base font-bold leading-snug text-foreground sm:text-lg">
                      {stage.title}
                    </h2>

                    <p className="rounded-xl border border-border/70 bg-secondary/35 p-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {stage.context}
                    </p>

                    <div className="text-sm font-semibold leading-relaxed text-foreground">
                      {stage.question}
                    </div>

                    {/* Options */}
                    <div className="space-y-2">
                      {stage.options.map((opt, idx) => {
                        const isRightOpt = idx === stage.correct;
                        const isChosenOpt = idx === chosenOption;

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleSelectOption(idx)}
                            className={cn(
                              'flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition-colors sm:gap-3 sm:p-3.5 sm:text-sm',
                              !isAnswered &&
                                'cursor-pointer border-border/80 bg-secondary/30 hover:border-sky-400/50 hover:bg-secondary/70 active:bg-secondary',
                              isAnswered &&
                                isRightOpt &&
                                'border-emerald-500/70 bg-emerald-500/12 text-emerald-100',
                              isAnswered &&
                                isChosenOpt &&
                                !isRightOpt &&
                                'border-rose-500/70 bg-rose-500/12 text-rose-100',
                              isAnswered &&
                                !isRightOpt &&
                                !isChosenOpt &&
                                'border-border/40 bg-secondary/15 opacity-50'
                            )}
                          >
                            <span
                              className={cn(
                                'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold sm:size-6 sm:text-xs',
                                isAnswered && isRightOpt
                                  ? 'bg-emerald-500 text-slate-950'
                                  : isAnswered && isChosenOpt && !isRightOpt
                                    ? 'bg-rose-500 text-white'
                                    : 'border border-border bg-card text-sky-400'
                              )}
                            >
                              {LETTERS[idx]}
                            </span>
                            <span className="leading-relaxed">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Feedback Alert */}
                    {isAnswered && (
                      <Alert
                        className={cn(
                          'border',
                          isCorrect
                            ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200'
                            : 'border-rose-500/50 bg-rose-500/10 text-rose-200'
                        )}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="size-4 text-emerald-400" />
                        ) : (
                          <XCircle className="size-4 text-rose-400" />
                        )}
                        <AlertTitle className="text-sm font-bold">
                          {isCorrect
                            ? `Chính xác (+${stage.tier * 100} XP)`
                            : 'Chưa chính xác'}
                        </AlertTitle>
                        <AlertDescription className="mt-1 text-xs leading-relaxed text-foreground/90">
                          <p>{stage.explanation}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <Button size="sm" variant="outline" onClick={handleRetry}>
                              <RotateCcw className="size-3.5" />
                              Thử lại
                            </Button>
                            <Button
                              size="sm"
                              className="bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                              onClick={handleNext}
                            >
                              Màn tiếp
                              <ArrowRight className="size-3.5" />
                            </Button>
                          </div>
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                </div>

                {/* Virtual Bench Panel */}
                <div
                  className={cn(
                    'rounded-2xl border border-border/80 bg-card/80 p-4 sm:p-5',
                    mobilePanel !== 'bench' && 'hidden xl:block'
                  )}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <Activity className="size-3.5" />
                      Bàn Thí Nghiệm
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      LIVE
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <CircuitSchematic type={stage.circuitType} sliderVal={sliderVal} />
                    <OscilloscopeBench
                      meters={stage.meters}
                      waveMode={stage.waveMode}
                      sliderLabel={stage.sliderLabel}
                      sliderUnit={stage.sliderUnit}
                      sliderMin={stage.sliderMin}
                      sliderMax={stage.sliderMax}
                      sliderVal={sliderVal}
                      onSliderChange={setSliderVal}
                    />
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Điều hướng chính"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/95 backdrop-blur-md sm:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid h-14 grid-cols-3">
          <button
            type="button"
            onClick={() => setView('library')}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
              view === 'library' ? 'text-sky-400' : 'text-muted-foreground'
            )}
          >
            <Library className="size-4" />
            Thư viện
          </button>

          <button
            type="button"
            onClick={() => setView('lab')}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors',
              view === 'lab' ? 'text-sky-400' : 'text-muted-foreground'
            )}
          >
            <Activity className="size-4" />
            Phòng Lab
          </button>

          <button
            type="button"
            onClick={() => setHandbookOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground transition-colors active:text-foreground"
          >
            <BookOpen className="size-4" />
            Sổ tay
          </button>
        </div>
      </nav>

      {/* Mobile Chapters & Book Switcher Dialog */}
      <Dialog open={chaptersOpen} onOpenChange={setChaptersOpen}>
        <DialogContent className="flex max-h-[85dvh] w-[calc(100vw-1.5rem)] flex-col gap-3 border-border bg-card p-4 sm:max-w-md">
          <DialogHeader className="text-left">
            <DialogTitle className="text-sm font-bold">Chọn sách &amp; Bài học</DialogTitle>
          </DialogHeader>

          <Select
            value={activeBook.id}
            onValueChange={(val) => {
              if (val) {
                handleOpenBook(val);
                setChaptersOpen(false);
              }
            }}
          >
            <SelectTrigger className="h-9 w-full shrink-0 border-border bg-secondary/60 text-xs font-medium">
              <SelectValue>
                <span className="font-mono text-sky-400">{activeBook.code}</span>
                <span className="truncate">{activeBook.title}</span>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {availableBooks.map((b) => (
                <SelectItem key={b.id} value={b.id} className="text-xs">
                  <span className="font-mono text-sky-400">{b.code}</span>
                  <span className="truncate">{b.title}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
            <div className="space-y-4">
              {renderChapterList()}
              <div className="border-t border-border/70 pt-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Mục lục {chapter.code}
                  </span>
                  <span className="font-mono text-[10px] text-sky-400">{chapter.pages}</span>
                </div>
                {renderTocList()}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <HandbookDialog book={activeBook} open={handbookOpen} onOpenChange={setHandbookOpen} />
    </div>
  );
}
