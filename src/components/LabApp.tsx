import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Download,
  Library,
  List,
  Loader2,
  Moon,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sun,
  Timer,
  Trophy,
  Upload,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BOOK_SUMMARIES,
  type Book,
  computeScoreFromSummaries,
  getBookCompletedCount,
  getBookStageCount,
  loadBookById,
} from '@/data/books';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
const THEME_KEY = 'ee_lab_theme';
const LETTERS = ['A', 'B', 'C', 'D'];

interface BookPosition {
  chapIdx: number;
  stageIdx: number;
}

interface SavedProgress {
  completed: Record<string, boolean>;
  missed?: Record<string, boolean>;
  score: number;
  activeBookId?: string;
  view?: 'library' | 'lab';
  lastPositions?: Record<string, BookPosition>;
}

function clampPositionForBook(book: Book, pos?: BookPosition): BookPosition {
  if (!pos) return { chapIdx: 0, stageIdx: 0 };
  const chapIdx = Math.min(Math.max(0, pos.chapIdx), Math.max(0, book.chapters.length - 1));
  const chapter = book.chapters[chapIdx];
  const stageIdx = chapter
    ? Math.min(Math.max(0, pos.stageIdx), Math.max(0, chapter.stages.length - 1))
    : 0;
  return { chapIdx, stageIdx };
}

function resolveBookUrlParams(book: Book): BookPosition | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  if (params.get('book') !== book.id) return null;

  const chapParam = params.get('chap');
  const stageParam = params.get('stage');
  let chapIdx = 0;
  if (chapParam) {
    const foundChap = book.chapters.findIndex((c) => c.id === chapParam);
    if (foundChap >= 0) chapIdx = foundChap;
  }

  let stageIdx = 0;
  if (stageParam) {
    const foundStage = book.chapters[chapIdx]?.stages.findIndex((s) => s.id === stageParam) ?? -1;
    if (foundStage >= 0) {
      stageIdx = foundStage;
    } else {
      for (let ci = 0; ci < book.chapters.length; ci++) {
        const si = book.chapters[ci].stages.findIndex((s) => s.id === stageParam);
        if (si >= 0) {
          chapIdx = ci;
          stageIdx = si;
          break;
        }
      }
    }
  }
  return { chapIdx, stageIdx };
}

function getTierBadgeClass(tier: number) {
  switch (tier) {
    case 1:
      return 'border-sky-500/35 bg-sky-500/10 text-sky-600 dark:text-sky-300';
    case 2:
      return 'border-emerald-500/35 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300';
    case 3:
      return 'border-amber-500/35 bg-amber-500/10 text-amber-600 dark:text-amber-300';
    default:
      return 'border-rose-500/35 bg-rose-500/10 text-rose-600 dark:text-rose-300';
  }
}

function formatTimer(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function LabApp() {
  const firstAvailableSummary =
    BOOK_SUMMARIES.find((b) => b.status === 'available') ?? BOOK_SUMMARIES[0];

  const [view, setView] = useState<'library' | 'lab'>('library');
  const [activeBookId, setActiveBookId] = useState<string>(firstAvailableSummary.id);
  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [isLoadingBook, setIsLoadingBook] = useState(false);

  const [chapIdx, setChapIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [lastPositions, setLastPositions] = useState<Record<string, BookPosition>>({});
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [missed, setMissed] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const [chosenOption, setChosenOption] = useState<number | null>(null);

  const [examMode, setExamMode] = useState(false);
  const [examSeed, setExamSeed] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);

  const [handbookOpen, setHandbookOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [mobilePanel, setMobilePanel] = useState<'mission' | 'bench'>('mission');

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const importInputRef = useRef<HTMLInputElement | null>(null);
  const lastPositionsRef = useRef(lastPositions);
  lastPositionsRef.current = lastPositions;

  const availableSummaries = useMemo(
    () => BOOK_SUMMARIES.filter((b) => b.status === 'available'),
    []
  );

  // Hydrate theme, SW update listener, PWA install prompt, URL & localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    }

    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => setInstallPrompt(null);
    const onSwUpdate = (e: Event) => {
      const custom = e as CustomEvent<ServiceWorker>;
      if (custom.detail) setWaitingWorker(custom.detail);
    };
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const bookParam = params.get('book');
      if (bookParam && BOOK_SUMMARIES.some((b) => b.id === bookParam && b.status === 'available')) {
        setActiveBookId(bookParam);
        setView('lab');
      } else {
        setView('library');
      }
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    window.addEventListener('sw-update-available', onSwUpdate);
    window.addEventListener('popstate', onPopState);

    let resolvedBookId = firstAvailableSummary.id;
    let resolvedPositions: Record<string, BookPosition> = {};
    let resolvedView: 'library' | 'lab' = 'library';

    try {
      const saved: SavedProgress | null = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        const savedCompleted = saved.completed || {};
        setCompleted(savedCompleted);
        setMissed(saved.missed || {});
        setScore(
          typeof saved.score === 'number'
            ? saved.score
            : computeScoreFromSummaries(savedCompleted)
        );
        if (saved.lastPositions && typeof saved.lastPositions === 'object') {
          resolvedPositions = saved.lastPositions;
          setLastPositions(resolvedPositions);
        }
        if (
          saved.activeBookId &&
          BOOK_SUMMARIES.some((b) => b.id === saved.activeBookId && b.status === 'available')
        ) {
          resolvedBookId = saved.activeBookId;
        }
        if (saved.view === 'lab' || saved.view === 'library') {
          resolvedView = saved.view;
        }
      }
    } catch {
      // ignore storage errors
    }

    // URL deep-link takes priority
    const params = new URLSearchParams(window.location.search);
    const urlBook = params.get('book');
    if (urlBook && BOOK_SUMMARIES.some((b) => b.id === urlBook && b.status === 'available')) {
      resolvedBookId = urlBook;
      resolvedView = 'lab';
    }

    setActiveBookId(resolvedBookId);
    setView(resolvedView);
    setHydrated(true);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
      window.removeEventListener('sw-update-available', onSwUpdate);
      window.removeEventListener('popstate', onPopState);
    };
  }, [firstAvailableSummary.id]);

  // Lazy-load the active book module when needed (lab view or handbook)
  useEffect(() => {
    if (!hydrated) return;
    if (view !== 'lab' && !handbookOpen) return;
    if (activeBook && activeBook.id === activeBookId) return;

    let cancelled = false;
    setIsLoadingBook(true);

    loadBookById(activeBookId)
      .then((loaded) => {
        if (cancelled) return;
        setActiveBook(loaded);
        const fromUrl = resolveBookUrlParams(loaded);
        const targetPos = fromUrl ?? clampPositionForBook(loaded, lastPositionsRef.current[loaded.id]);
        setChapIdx(targetPos.chapIdx);
        setStageIdx(targetPos.stageIdx);
        setLastPositions((prev) => ({
          ...prev,
          [loaded.id]: targetPos,
        }));
      })
      .finally(() => {
        if (!cancelled) setIsLoadingBook(false);
      });

    return () => {
      cancelled = true;
    };
  }, [hydrated, view, handbookOpen, activeBookId, activeBook]);

  const chapter = activeBook ? (activeBook.chapters[chapIdx] ?? activeBook.chapters[0]) : null;
  const stage = chapter ? (chapter.stages[stageIdx] ?? chapter.stages[0]) : null;

  const [sliderVal, setSliderVal] = useState<number>(50);

  // Reset question state, slider & timer when changing stage
  useEffect(() => {
    if (!stage) return;
    setChosenOption(null);
    setSliderVal(stage.sliderDefault);
    setElapsedSec(0);
  }, [activeBook?.id, chapIdx, stageIdx, stage?.id, stage?.sliderDefault]);

  // Timer in Exam Mode
  useEffect(() => {
    if (view !== 'lab' || !examMode || chosenOption !== null || !stage) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [view, examMode, chosenOption, stage]);

  // Persist progress to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completed,
          missed,
          score,
          activeBookId,
          view,
          lastPositions,
        } satisfies SavedProgress)
      );
    } catch {
      // ignore storage errors
    }
  }, [hydrated, completed, missed, score, activeBookId, view, lastPositions]);

  // Sync URL query params for F5 & deep-linking
  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (view === 'lab' && activeBook && chapter && stage) {
      url.searchParams.set('book', activeBook.id);
      url.searchParams.set('chap', chapter.id);
      url.searchParams.set('stage', stage.id);
    } else if (view === 'library') {
      url.searchParams.delete('book');
      url.searchParams.delete('chap');
      url.searchParams.delete('stage');
    } else {
      return;
    }
    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [hydrated, view, activeBook, chapter, stage]);

  // Always shuffle options deterministically by stage.id (and re-shuffle on retry / exam mode)
  // so the correct answer is evenly distributed across A/B/C/D instead of staying at A.
  const displayOptions = useMemo(() => {
    if (!stage) return [];
    const items = stage.options.map((text, origIdx) => ({ text, origIdx }));
    let hash = (examSeed + 1) * 2654435761;
    for (let i = 0; i < stage.id.length; i++) {
      hash = (Math.imul(hash ^ stage.id.charCodeAt(i), 16777619)) >>> 0;
    }
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      hash = (Math.imul(hash, 1664525) + 1013904223) >>> 0;
      const j = hash % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [stage, examSeed]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#070d19' : '#f8fafc');
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
  };

  const updatePosition = (bookId: string, nextChap: number, nextStage: number) => {
    setChapIdx(nextChap);
    setStageIdx(nextStage);
    setLastPositions((prev) => ({
      ...prev,
      [bookId]: { chapIdx: nextChap, stageIdx: nextStage },
    }));
  };

  const handleOpenBook = (bookId: string) => {
    const target = BOOK_SUMMARIES.find((b) => b.id === bookId && b.status === 'available');
    if (!target) return;
    setActiveBookId(target.id);
    setMobilePanel('mission');
    setView('lab');
  };

  const handleSelectChapter = (idx: number) => {
    if (!activeBook) return;
    updatePosition(activeBook.id, idx, 0);
    setMobilePanel('mission');
    setChaptersOpen(false);
  };

  const handleSelectStage = (idx: number) => {
    if (!activeBook) return;
    updatePosition(activeBook.id, chapIdx, idx);
  };

  const handleSelectOption = (origIdx: number) => {
    if (chosenOption !== null || !stage) return;
    setChosenOption(origIdx);

    if (origIdx === stage.correct) {
      if (!completed[stage.id]) {
        const nextCompleted = { ...completed, [stage.id]: true };
        setCompleted(nextCompleted);
        setScore(computeScoreFromSummaries(nextCompleted));
      }
      if (missed[stage.id]) {
        const nextMissed = { ...missed };
        delete nextMissed[stage.id];
        setMissed(nextMissed);
      }
    } else {
      setMissed((prev) => ({ ...prev, [stage.id]: true }));
    }
  };

  const handleRetry = () => {
    if (!stage) return;
    setChosenOption(null);
    setSliderVal(stage.sliderDefault);
    setElapsedSec(0);
    setExamSeed((s) => s + 1);
  };

  const handleNext = () => {
    if (!activeBook || !chapter) return;
    setMobilePanel('mission');
    if (stageIdx + 1 < chapter.stages.length) {
      updatePosition(activeBook.id, chapIdx, stageIdx + 1);
    } else if (chapIdx + 1 < activeBook.chapters.length) {
      updatePosition(activeBook.id, chapIdx + 1, 0);
    } else {
      updatePosition(activeBook.id, 0, 0);
    }
  };

  const missedInBook = useMemo(() => {
    if (!activeBook) return [];
    const list: { chapIdx: number; stageIdx: number; id: string }[] = [];
    activeBook.chapters.forEach((c, ci) => {
      c.stages.forEach((s, si) => {
        if (missed[s.id]) list.push({ chapIdx: ci, stageIdx: si, id: s.id });
      });
    });
    return list;
  }, [activeBook, missed]);

  const handleJumpToMissed = () => {
    if (!activeBook || missedInBook.length === 0) return;
    const next =
      missedInBook.find((m) => !(m.chapIdx === chapIdx && m.stageIdx === stageIdx)) ??
      missedInBook[0];
    updatePosition(activeBook.id, next.chapIdx, next.stageIdx);
    setMobilePanel('mission');
  };

  // Desktop keyboard shortcuts (1-4 / A-D, Enter, R, H)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key.toLowerCase() === 'h' && !chaptersOpen && !resetOpen) {
        e.preventDefault();
        setHandbookOpen((o) => !o);
        return;
      }

      if (view !== 'lab' || handbookOpen || chaptersOpen || resetOpen || !stage) return;

      const key = e.key.toLowerCase();
      if (chosenOption === null) {
        const idxMap: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          a: 0,
          b: 1,
          c: 2,
          d: 3,
        };
        if (key in idxMap) {
          const picked = displayOptions[idxMap[key]];
          if (picked) {
            e.preventDefault();
            handleSelectOption(picked.origIdx);
          }
        }
      } else {
        if (key === 'enter') {
          e.preventDefault();
          handleNext();
        } else if (key === 'r') {
          e.preventDefault();
          handleRetry();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleResetCurrentBook = () => {
    if (!activeBook) return;
    const bookStageIds = new Set(activeBook.chapters.flatMap((c) => c.stages.map((s) => s.id)));
    const nextCompleted: Record<string, boolean> = {};
    for (const [id, done] of Object.entries(completed)) {
      if (done && !bookStageIds.has(id)) nextCompleted[id] = true;
    }
    const nextMissed: Record<string, boolean> = {};
    for (const [id, flag] of Object.entries(missed)) {
      if (flag && !bookStageIds.has(id)) nextMissed[id] = true;
    }
    setCompleted(nextCompleted);
    setMissed(nextMissed);
    setScore(computeScoreFromSummaries(nextCompleted));
    setChosenOption(null);
    updatePosition(activeBook.id, 0, 0);
    setResetOpen(false);
  };

  const handleResetAll = () => {
    setCompleted({});
    setMissed({});
    setScore(0);
    setChosenOption(null);
    setLastPositions({});
    setChapIdx(0);
    setStageIdx(0);
    setResetOpen(false);
  };

  const handleExportProgress = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      completed,
      missed,
      score,
      activeBookId,
      lastPositions,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ee-lab-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setImportStatus('Đã xuất file sao lưu JSON.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<SavedProgress>;
      if (!parsed || typeof parsed.completed !== 'object' || parsed.completed === null) {
        setImportStatus('File không hợp lệ (thiếu dữ liệu tiến độ).');
        return;
      }
      const nextCompleted = parsed.completed as Record<string, boolean>;
      const nextMissed = (parsed.missed && typeof parsed.missed === 'object' ? parsed.missed : {}) as Record<string, boolean>;
      setCompleted(nextCompleted);
      setMissed(nextMissed);
      setScore(computeScoreFromSummaries(nextCompleted));
      if (parsed.lastPositions && typeof parsed.lastPositions === 'object') {
        setLastPositions(parsed.lastPositions);
      }
      setImportStatus('Đã khôi phục tiến độ thành công!');
    } catch {
      setImportStatus('Không thể đọc file JSON. Vui lòng kiểm tra lại.');
    } finally {
      e.target.value = '';
    }
  };

  const activeSummary =
    BOOK_SUMMARIES.find((b) => b.id === activeBookId) ?? firstAvailableSummary;
  const bookTotalStages = activeBook ? getBookStageCount(activeBook) : activeSummary.stageIds.length;
  const bookDoneCount = activeBook
    ? getBookCompletedCount(activeBook, completed)
    : activeSummary.stageIds.filter((id) => Boolean(completed[id])).length;

  const isAnswered = chosenOption !== null;
  const isCorrect = stage ? chosenOption === stage.correct : false;

  const renderChapterList = () => {
    if (!activeBook) return null;
    return (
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
                    isBoss
                      ? 'text-amber-500 dark:text-amber-400'
                      : isActive
                        ? 'text-sky-500 dark:text-sky-400'
                        : 'text-muted-foreground'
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
  };

  const renderTocList = () => {
    if (!chapter) return null;
    return (
      <div className="space-y-1.5">
        {chapter.toc.map((t) => (
          <div
            key={`${t.sec}-${t.page}`}
            className="flex items-start justify-between gap-2 rounded-lg bg-secondary/35 px-2.5 py-1.5 text-[11px]"
          >
            <span className="leading-snug text-foreground/85">
              <span className="font-mono text-sky-500 dark:text-sky-400">{t.sec}</span> {t.name}
            </span>
            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
              Tr.{t.page}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="flex min-h-dvh flex-col">
      {/* PWA Update Available Banner */}
      {waitingWorker && (
        <div className="flex items-center justify-center gap-3 border-b border-sky-500/30 bg-sky-500/15 px-4 py-2 text-xs text-foreground">
          <span>Có phiên bản EE-LAB mới sẵn sàng.</span>
          <Button
            size="sm"
            className="h-7 bg-sky-500 px-2.5 text-xs text-slate-950 hover:bg-sky-400"
            onClick={() => {
              waitingWorker.postMessage({ type: 'SKIP_WAITING' });
              window.location.reload();
            }}
          >
            <RefreshCw className="size-3" />
            Cập nhật ngay
          </Button>
        </div>
      )}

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
              <span className="text-sm font-bold tracking-tight text-foreground">EE-LAB</span>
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
                  value={activeBookId}
                  onValueChange={(val) => {
                    if (val) handleOpenBook(val);
                  }}
                >
                  <SelectTrigger className="h-8 w-[240px] border-border/80 bg-card/70 text-xs font-medium">
                    <SelectValue>
                      <span className="font-mono text-sky-500 dark:text-sky-400">
                        {activeSummary.code}
                      </span>
                      <span className="truncate">{activeSummary.title}</span>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {availableSummaries.map((b) => (
                      <SelectItem key={b.id} value={b.id} className="text-xs">
                        <span className="font-mono text-sky-500 dark:text-sky-400">{b.code}</span>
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
                className="h-8 border-sky-500/40 bg-sky-500/15 px-2.5 text-xs text-sky-600 hover:bg-sky-500/25 dark:text-sky-300"
              >
                <Download className="size-3.5" />
                <span className="hidden sm:inline">Cài app</span>
              </Button>
            )}

            <div className="flex items-center gap-1 rounded-full border border-border/80 bg-card/70 px-2.5 py-1 text-xs font-semibold">
              <Zap className="size-3.5 text-amber-500 dark:text-amber-400" />
              <span className="font-mono tabular-nums text-foreground">{score}</span>
              <span className="hidden text-[11px] text-muted-foreground sm:inline">XP</span>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setHandbookOpen(true)}
              title="Mở Sổ tay (Phím H)"
              className="hidden h-8 border-border/80 bg-card/70 px-2.5 text-xs sm:inline-flex"
            >
              <BookOpen className="size-3.5 text-sky-500 dark:text-sky-400" />
              Sổ tay
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              aria-label="Chuyển đổi giao diện sáng/tối"
              className="size-8 text-muted-foreground hover:text-foreground"
            >
              {theme === 'dark' ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={() => {
                setImportStatus(null);
                setResetOpen(true);
              }}
              title="Sao lưu & Đặt lại tiến độ"
              aria-label="Sao lưu và đặt lại tiến độ"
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
          books={BOOK_SUMMARIES}
          activeBookId={activeBookId}
          completed={completed}
          onSelectBook={handleOpenBook}
        />
      ) : isLoadingBook || !activeBook || !chapter || !stage ? (
        <div className="flex flex-1 items-center justify-center p-12 text-sm text-muted-foreground">
          <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card/80 px-4 py-3">
            <Loader2 className="size-4 animate-spin text-sky-400" />
            <span>Đang tải giáo trình {activeSummary.code}...</span>
          </div>
        </div>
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
                <List className="size-4 shrink-0 text-sky-500 dark:text-sky-400" />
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

            <div className="shrink-0 rounded-xl border border-border/80 bg-card/75 px-2.5 py-2 text-center font-mono text-xs font-semibold tabular-nums text-emerald-500 dark:text-emerald-400">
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
                    <span className="font-mono text-[11px] tabular-nums text-emerald-500 dark:text-emerald-400">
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
                    <span className="font-mono text-[10px] text-sky-500 dark:text-sky-400">
                      {chapter.pages}
                    </span>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
                    {renderTocList()}
                  </div>
                </div>
              </div>
            </aside>

            {/* Workspace Column */}
            <section className="min-w-0 space-y-4">
              {/* Stage Pills Strip + Exam/Missed Controls + Mobile Panel Switcher */}
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-0.5">
                    {chapter.stages.map((s, idx) => {
                      const isDone = Boolean(completed[s.id]);
                      const isMissed = Boolean(missed[s.id]);
                      const isAct = idx === stageIdx;
                      const shortLabel = s.tierName.split('•')[1]?.trim() || s.tierName;

                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => handleSelectStage(idx)}
                          className={cn(
                            'shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                            isAct
                              ? 'border-sky-400/70 bg-sky-500 font-semibold text-slate-950'
                              : isMissed
                                ? 'border-rose-500/50 bg-rose-500/12 text-rose-500 dark:text-rose-300'
                                : isDone
                                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                                  : 'border-border/80 bg-card/70 text-muted-foreground hover:text-foreground'
                          )}
                        >
                          {isDone ? '✓' : isMissed ? '!' : `${idx + 1}.`} {shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick Mode Controls: Missed Review + Exam Shuffle/Timer */}
                  <div className="flex shrink-0 items-center gap-1.5">
                    {missedInBook.length > 0 && (
                      <button
                        type="button"
                        onClick={handleJumpToMissed}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-[11px] font-medium text-rose-500 transition-colors hover:bg-rose-500/20 dark:text-rose-300"
                        title="Nhảy tới màn vừa trả lời sai để ôn lại"
                      >
                        <AlertTriangle className="size-3" />
                        Ôn câu sai ({missedInBook.length})
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setExamMode((m) => !m);
                        setExamSeed((s) => s + 1);
                        setElapsedSec(0);
                      }}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors',
                        examMode
                          ? 'border-amber-500/50 bg-amber-500/15 text-amber-600 dark:text-amber-300'
                          : 'border-border/80 bg-card/70 text-muted-foreground hover:text-foreground'
                      )}
                      title="Chế độ Kiểm tra: xáo trộn đáp án & bấm giờ"
                    >
                      {examMode ? (
                        <>
                          <Timer className="size-3" />
                          <span className="font-mono tabular-nums">{formatTimer(elapsedSec)}</span>
                        </>
                      ) : (
                        <>
                          <Shuffle className="size-3" />
                          Thi thử
                        </>
                      )}
                    </button>
                  </div>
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
                        ? 'bg-secondary text-emerald-500 dark:text-emerald-300'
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
                      {displayOptions.map((item, displayIdx) => {
                        const isRightOpt = item.origIdx === stage.correct;
                        const isChosenOpt = item.origIdx === chosenOption;

                        return (
                          <button
                            key={item.origIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleSelectOption(item.origIdx)}
                            className={cn(
                              'flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition-colors sm:gap-3 sm:p-3.5 sm:text-sm',
                              !isAnswered &&
                                'cursor-pointer border-border/80 bg-secondary/30 hover:border-sky-400/50 hover:bg-secondary/70 active:bg-secondary',
                              isAnswered &&
                                isRightOpt &&
                                'border-emerald-500/70 bg-emerald-500/12 text-emerald-900 dark:text-emerald-100',
                              isAnswered &&
                                isChosenOpt &&
                                !isRightOpt &&
                                'border-rose-500/70 bg-rose-500/12 text-rose-900 dark:text-rose-100',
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
                                    : 'border border-border bg-card text-sky-500 dark:text-sky-400'
                              )}
                            >
                              {LETTERS[displayIdx]}
                            </span>
                            <span className="leading-relaxed">{item.text}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Keyboard shortcut hint on Desktop */}
                    <p className="hidden text-[11px] text-muted-foreground/75 lg:block">
                      Phím tắt: <kbd className="rounded border border-border px-1 font-mono">A–D</kbd>{' '}
                      chọn đáp án •{' '}
                      <kbd className="rounded border border-border px-1 font-mono">Enter</kbd> màn tiếp •{' '}
                      <kbd className="rounded border border-border px-1 font-mono">R</kbd> thử lại •{' '}
                      <kbd className="rounded border border-border px-1 font-mono">H</kbd> sổ tay
                    </p>

                    {/* Feedback Alert */}
                    {isAnswered && (
                      <Alert
                        className={cn(
                          'border',
                          isCorrect
                            ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200'
                            : 'border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-200'
                        )}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="size-4 text-emerald-500 dark:text-emerald-400" />
                        ) : (
                          <XCircle className="size-4 text-rose-500 dark:text-rose-400" />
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
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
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
                      sliderDefault={stage.sliderDefault}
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
              view === 'library' ? 'text-sky-500 dark:text-sky-400' : 'text-muted-foreground'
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
              view === 'lab' ? 'text-sky-500 dark:text-sky-400' : 'text-muted-foreground'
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
            value={activeBookId}
            onValueChange={(val) => {
              if (val) {
                handleOpenBook(val);
                setChaptersOpen(false);
              }
            }}
          >
            <SelectTrigger className="h-9 w-full shrink-0 border-border bg-secondary/60 text-xs font-medium">
              <SelectValue>
                <span className="font-mono text-sky-500 dark:text-sky-400">
                  {activeSummary.code}
                </span>
                <span className="truncate">{activeSummary.title}</span>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {availableSummaries.map((b) => (
                <SelectItem key={b.id} value={b.id} className="text-xs">
                  <span className="font-mono text-sky-500 dark:text-sky-400">{b.code}</span>
                  <span className="truncate">{b.title}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
            <div className="space-y-4">
              {renderChapterList()}
              {chapter && (
                <div className="border-t border-border/70 pt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Mục lục {chapter.code}
                    </span>
                    <span className="font-mono text-[10px] text-sky-500 dark:text-sky-400">
                      {chapter.pages}
                    </span>
                  </div>
                  {renderTocList()}
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Progress Backup & Reset Confirmation Dialog */}
      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent className="w-[calc(100vw-1.5rem)] border-border bg-card p-5 sm:max-w-md">
          <DialogHeader className="text-left">
            <DialogTitle className="text-base font-bold">Sao lưu &amp; Đặt lại tiến độ</DialogTitle>
            <DialogDescription className="text-xs leading-relaxed text-muted-foreground">
              Xuất/nhập file JSON để chuyển tiến độ sang thiết bị khác, hoặc đặt lại tiến độ học tập.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Button type="button" variant="outline" size="sm" onClick={handleExportProgress}>
              <Download className="size-3.5" />
              Xuất JSON
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => importInputRef.current?.click()}
            >
              <Upload className="size-3.5" />
              Nhập JSON
            </Button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>

          {importStatus && (
            <p className="rounded-lg bg-secondary/60 px-3 py-2 text-xs text-sky-500 dark:text-sky-300">
              {importStatus}
            </p>
          )}

          <DialogFooter className="mt-2 flex-col gap-2 border-t border-border/70 pt-3 sm:flex-col">
            {view === 'lab' && activeBook && (
              <Button
                type="button"
                variant="outline"
                onClick={handleResetCurrentBook}
                className="w-full border-amber-500/40 bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 dark:text-amber-200"
              >
                Đặt lại chỉ {activeBook.code} ({bookDoneCount}/{bookTotalStages} màn)
              </Button>
            )}
            <Button
              type="button"
              variant="destructive"
              onClick={handleResetAll}
              className="w-full"
            >
              Đặt lại toàn bộ thư viện ({score} XP)
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setResetOpen(false)}
              className="w-full"
            >
              Đóng
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {activeBook && (
        <HandbookDialog book={activeBook} open={handbookOpen} onOpenChange={setHandbookOpen} />
      )}
    </div>
  );
}
