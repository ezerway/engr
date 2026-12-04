import { useMemo, useState } from 'react';
import { ArrowUpRight, Clock, Search } from 'lucide-react';
import {
  type BookAccent,
  type BookSummary,
  getSummaryCompletedCount,
  getSummaryStageCount,
} from '@/data/books';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface BookLibraryProps {
  books: BookSummary[];
  activeBookId: string;
  completed: Record<string, boolean>;
  onSelectBook: (bookId: string) => void;
}

const ACCENT_DOT: Record<BookAccent, string> = {
  sky: 'bg-sky-400',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
  violet: 'bg-violet-400',
};

const ACCENT_TEXT: Record<BookAccent, string> = {
  sky: 'text-sky-400',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
  violet: 'text-violet-400',
};

export function BookLibrary({
  books,
  activeBookId,
  completed,
  onSelectBook,
}: BookLibraryProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'available' | 'coming-soon'>('ALL');

  const levels = useMemo(() => {
    return Array.from(new Set(books.map((b) => b.level)));
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      if (levelFilter !== 'ALL' && book.level !== levelFilter) return false;
      if (statusFilter !== 'ALL' && book.status !== statusFilter) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.subtitle.toLowerCase().includes(q) ||
        book.profession.toLowerCase().includes(q) ||
        book.level.toLowerCase().includes(q) ||
        book.code.toLowerCase().includes(q) ||
        book.authors.toLowerCase().includes(q)
      );
    });
  }, [books, query, levelFilter, statusFilter]);

  const availableBooks = books.filter((b) => b.status === 'available');
  const totalStagesAll = availableBooks.reduce((sum, b) => sum + getSummaryStageCount(b), 0);
  const totalDoneAll = availableBooks.reduce(
    (sum, b) => sum + getSummaryCompletedCount(b, completed),
    0
  );
  const overallPct = totalStagesAll > 0 ? Math.round((totalDoneAll / totalStagesAll) * 100) : 0;

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8 sm:pb-10">
      {/* Minimal Header + Inline Progress */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-400">
            Thư viện giáo trình
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Phòng Lab Thực Hành Nghề
          </h1>
          <p className="text-sm text-muted-foreground">
            Chọn giáo trình để mở mô phỏng mạch, đồng hồ đo và bài tập theo mục lục.
          </p>
        </div>

        <div className="flex w-full flex-col gap-1.5 rounded-xl border border-border/70 bg-card/60 px-3.5 py-2.5 sm:w-64">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Tiến độ chung</span>
            <span className="font-mono font-semibold tabular-nums text-foreground">
              {totalDoneAll}/{totalStagesAll} ({overallPct}%)
            </span>
          </div>
          <Progress value={overallPct} className="h-1.5" />
        </div>
      </div>

      {/* Compact Search & Horizontal Scrollable Filter Pills */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm giáo trình, mã môn, nghề..."
            className="h-9 border-border/80 bg-card/70 pl-9 text-sm"
          />
        </div>

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {[
            { id: 'ALL' as const, label: `Tất cả (${books.length})` },
            { id: 'available' as const, label: `Sẵn sàng (${availableBooks.length})` },
            {
              id: 'coming-soon' as const,
              label: `Sắp có (${books.length - availableBooks.length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={cn(
                'shrink-0 cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                statusFilter === tab.id
                  ? 'border-sky-400/60 bg-sky-500/15 text-sky-300'
                  : 'border-border/70 bg-card/50 text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}

          {levels.length > 1 && (
            <>
              <span className="mx-1 h-4 w-px shrink-0 bg-border/80" />
              <button
                type="button"
                onClick={() => setLevelFilter('ALL')}
                className={cn(
                  'shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                  levelFilter === 'ALL'
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                Mọi trình độ
              </button>
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={cn(
                    'shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                    levelFilter === lvl
                      ? 'bg-secondary text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {lvl}
                </button>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Minimalist Book Cards Grid */}
      {filteredBooks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/80 py-12 text-center text-sm text-muted-foreground">
          Không tìm thấy giáo trình phù hợp với &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => {
            const isAvailable = book.status === 'available';
            const isCurrent = book.id === activeBookId && isAvailable;
            const stageCount = getSummaryStageCount(book);
            const doneCount = getSummaryCompletedCount(book, completed);
            const pct = stageCount > 0 ? Math.round((doneCount / stageCount) * 100) : 0;

            return (
              <button
                key={book.id}
                type="button"
                disabled={!isAvailable}
                onClick={() => isAvailable && onSelectBook(book.id)}
                className={cn(
                  'group relative flex flex-col justify-between rounded-2xl border bg-card/75 p-5 text-left transition-all',
                  isAvailable
                    ? 'cursor-pointer border-border/80 hover:border-sky-400/50 hover:bg-card active:scale-[0.99]'
                    : 'cursor-not-allowed border-border/50 opacity-55',
                  isCurrent && 'border-sky-400/60 ring-1 ring-sky-400/30'
                )}
              >
                <div className="space-y-3">
                  {/* Meta Row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={cn('size-2 rounded-full', ACCENT_DOT[book.accent])} />
                      <span
                        className={cn(
                          'font-mono text-xs font-semibold',
                          ACCENT_TEXT[book.accent]
                        )}
                      >
                        {book.code}
                      </span>
                      <span className="text-border">•</span>
                      <span className="text-xs text-muted-foreground">{book.level}</span>
                    </div>

                    {isAvailable ? (
                      <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Clock className="size-3" />
                        Sắp có
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-1">
                    <h2 className="text-base font-bold leading-snug text-foreground group-hover:text-primary">
                      {book.title}
                    </h2>
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {book.subtitle}
                    </p>
                  </div>

                  {/* Profession */}
                  <p className="truncate text-[11px] text-muted-foreground/80">
                    {book.profession}
                  </p>
                </div>

                {/* Footer Progress */}
                <div className="mt-5 space-y-2 border-t border-border/60 pt-3.5">
                  {isAvailable ? (
                    <>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-muted-foreground">
                          {book.chapterCount} bài • {stageCount} màn
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-foreground">
                          {doneCount}/{stageCount}
                        </span>
                      </div>
                      <Progress value={pct} className="h-1" />
                    </>
                  ) : (
                    <span className="text-[11px] text-muted-foreground">
                      Đang số hóa nội dung &amp; mô phỏng
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
