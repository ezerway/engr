import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import type { WaveMode } from '@/data/types';

interface OscilloscopeBenchProps {
  meters: { v: string; i: string; f: string };
  waveMode: WaveMode;
  sliderLabel: string;
  sliderUnit: string;
  sliderMin: number;
  sliderMax: number;
  sliderDefault: number;
  sliderVal: number;
  onSliderChange: (val: number) => void;
}

/**
 * Scales the first numeric value inside a meter reading string proportionally
 * when the user moves the parameter slider away from sliderDefault.
 */
function formatDynamicMeter(raw: string, ratio: number, kind: 'v' | 'i' | 'f'): string {
  if (Math.abs(ratio - 1) < 0.005) return raw;
  // Don't scale ranges like "0.02–0.04A" or descriptive strings without leading number
  if (/[–-]/.test(raw) && /\d\s*[–-]\s*\d/.test(raw)) return raw;
  const match = raw.match(/^(~?\s*[+-]?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return raw;

  const [, prefix, numStr, suffix] = match;
  const base = Number(numStr);
  if (!Number.isFinite(base) || base === 0) return raw;

  const scale = kind === 'f' ? 0.6 + 0.4 * ratio : 0.35 + 0.65 * ratio;
  const next = base * scale;
  const decimals = numStr.includes('.') ? Math.min(2, numStr.split('.')[1].length) : next < 10 ? 1 : 0;
  return `${prefix}${next.toFixed(decimals)}${suffix}`;
}

export function OscilloscopeBench({
  meters,
  waveMode,
  sliderLabel,
  sliderUnit,
  sliderMin,
  sliderMax,
  sliderDefault,
  sliderVal,
  onSliderChange,
}: OscilloscopeBenchProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isRunning, setIsRunning] = useState(true);
  const [canvasSize, setCanvasSize] = useState({ width: 460, height: 120 });

  const ratio = useMemo(() => {
    if (sliderDefault === 0) {
      const span = sliderMax - sliderMin || 1;
      return 0.5 + ((sliderVal - sliderMin) / span);
    }
    return Math.max(0.15, Math.min(2.5, sliderVal / sliderDefault));
  }, [sliderVal, sliderDefault, sliderMin, sliderMax]);

  const liveMeters = useMemo(
    () => ({
      v: formatDynamicMeter(meters.v, ratio, 'v'),
      i: formatDynamicMeter(meters.i, ratio, 'i'),
      f: formatDynamicMeter(meters.f, ratio, 'f'),
    }),
    [meters.v, meters.i, meters.f, ratio]
  );

  // Responsive HiDPI canvas sizing via ResizeObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        setCanvasSize({
          width: Math.round(rect.width),
          height: rect.width < 420 ? 108 : 124,
        });
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Animated HiDPI waveform rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width: w, height: h } = canvasSize;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const normPct = ((sliderVal - sliderMin) / (sliderMax - sliderMin || 1)) * 100;
    const amp = Math.min(h * 0.38, Math.max(12, (normPct / 100) * (h * 0.36)));
    const freq = waveMode === 'dc-clean' ? 0.02 : 0.032 + (normPct / 100) * 0.012;

    let rafId = 0;
    let phase = 0;

    const drawFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Center axis
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // CH1 Input reference (cyan dashed)
      if (waveMode !== 'dc-clean') {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const y = h / 2 - Math.sin(x * freq - phase) * (amp * 0.55);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // CH2 Output waveform (emerald solid)
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        let y = h / 2;
        const s = Math.sin(x * freq - phase);
        if (waveMode === 'dc-clean') {
          const ripple = Math.sin(x * 0.12 - phase * 2) * 1.2;
          y = h / 2 - amp * 0.72 + ripple;
        } else if (waveMode === 'amp-sine') {
          y = h / 2 - s * amp;
        } else if (waveMode === 'invert-sine') {
          y = h / 2 + s * amp;
        } else if (waveMode === 'square' || waveMode === 'sine-to-square') {
          y = s >= 0 ? h / 2 - amp * 0.85 : h / 2 + amp * 0.85;
        } else if (waveMode === 'push-pull-wave') {
          y = h / 2 - s * amp * 0.92;
        } else {
          y = h / 2 - s * amp * 0.75;
        }
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (isRunning && !prefersReducedMotion) {
        phase += 0.045;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [waveMode, sliderVal, sliderMin, sliderMax, canvasSize, isRunning]);

  return (
    <div className="space-y-3">
      {/* VOM Meters */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-border/80 bg-[#060b16] p-2 text-center sm:p-2.5">
          <div className="truncate text-[10px] font-medium uppercase tracking-wider text-slate-400">
            Điện áp
          </div>
          <div className="mt-0.5 truncate font-mono text-xs font-bold tabular-nums text-emerald-400 sm:text-sm">
            {liveMeters.v}
          </div>
        </div>
        <div className="rounded-xl border border-border/80 bg-[#060b16] p-2 text-center sm:p-2.5">
          <div className="truncate text-[10px] font-medium uppercase tracking-wider text-slate-400">
            Dòng điện
          </div>
          <div className="mt-0.5 truncate font-mono text-xs font-bold tabular-nums text-sky-400 sm:text-sm">
            {liveMeters.i}
          </div>
        </div>
        <div className="rounded-xl border border-border/80 bg-[#060b16] p-2 text-center sm:p-2.5">
          <div className="truncate text-[10px] font-medium uppercase tracking-wider text-slate-400">
            Tần số
          </div>
          <div className="mt-0.5 truncate font-mono text-xs font-bold tabular-nums text-amber-400 sm:text-sm">
            {liveMeters.f}
          </div>
        </div>
      </div>

      {/* Oscilloscope */}
      <div className="overflow-hidden rounded-xl border border-border/80 bg-[#040914]">
        <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-900/70 px-3 py-1.5 text-[10px] font-medium text-slate-400 sm:text-[11px]">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-mono text-slate-300">SCOPE</span>
            <span className="hidden items-center gap-1 text-sky-400 sm:inline-flex">
              <span className="inline-block h-0.5 w-3 border-t border-dashed border-sky-400" />
              CH1 In
            </span>
            <span className="hidden items-center gap-1 text-emerald-400 sm:inline-flex">
              <span className="inline-block h-0.5 w-3 bg-emerald-400" />
              CH2 Out
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-200 transition-colors hover:bg-slate-700"
              title={isRunning ? 'Tạm dừng sóng (Hold)' : 'Chạy sóng (Run)'}
            >
              {isRunning ? <Pause className="size-2.5" /> : <Play className="size-2.5" />}
              {isRunning ? 'RUN' : 'HOLD'}
            </button>
            <Badge
              variant="outline"
              className="shrink-0 border-emerald-500/40 bg-emerald-500/10 font-mono text-[10px] text-emerald-300"
            >
              {waveMode.toUpperCase()}
            </Badge>
          </div>
        </div>
        <div ref={containerRef} className="w-full">
          <canvas
            ref={canvasRef}
            style={{ width: '100%', height: `${canvasSize.height}px` }}
            className="block"
          />
        </div>
      </div>

      {/* Parameter Slider */}
      <div className="rounded-xl border border-border/80 bg-secondary/40 p-3 sm:p-3.5">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
          <span className="truncate font-medium text-foreground/90">{sliderLabel}</span>
          <span className="shrink-0 font-mono font-bold tabular-nums text-sky-400">
            {sliderVal} {sliderUnit}
          </span>
        </div>
        <Slider
          min={sliderMin}
          max={sliderMax}
          value={[sliderVal]}
          onValueChange={(val) => {
            const next = Array.isArray(val) ? val[0] : val;
            if (typeof next === 'number') onSliderChange(next);
          }}
          className="cursor-pointer py-1"
        />
      </div>
    </div>
  );
}
