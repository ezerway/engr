import React, { useEffect, useRef } from 'react';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';

interface OscilloscopeBenchProps {
  meters: { v: string; i: string; f: string };
  waveMode: string;
  sliderLabel: string;
  sliderUnit: string;
  sliderMin: number;
  sliderMax: number;
  sliderVal: number;
  onSliderChange: (val: number) => void;
}

export function OscilloscopeBench({
  meters,
  waveMode,
  sliderLabel,
  sliderUnit,
  sliderMin,
  sliderMax,
  sliderVal,
  onSliderChange,
}: OscilloscopeBenchProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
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
    for (let y = 0; y <= h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Center axis
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    const normPct = ((sliderVal - sliderMin) / (sliderMax - sliderMin || 1)) * 100;
    const amp = Math.min(44, Math.max(14, (normPct / 100) * 42));
    const freq = 0.035;

    // Input reference (cyan dashed)
    if (waveMode !== 'dc-clean') {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h / 2 - Math.sin(x * freq) * (amp * 0.55);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Output waveform (emerald solid)
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      let y = h / 2;
      const s = Math.sin(x * freq);
      if (waveMode === 'dc-clean') {
        y = h / 2 - amp * 0.7;
      } else if (waveMode === 'amp-sine') {
        y = h / 2 - s * amp;
      } else if (waveMode === 'invert-sine') {
        y = h / 2 + s * amp;
      } else if (waveMode === 'square' || waveMode === 'sine-to-square') {
        y = s >= 0 ? h / 2 - amp * 0.85 : h / 2 + amp * 0.85;
      } else if (waveMode === 'push-pull-wave') {
        y = h / 2 - s * amp * 0.9;
      } else {
        y = h / 2 - s * amp * 0.75;
      }
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, [waveMode, sliderVal, sliderMin, sliderMax]);

  return (
    <div className="space-y-3">
      {/* VOM Meters */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-border/80 bg-[#060b16] p-2 text-center sm:p-2.5">
          <div className="truncate text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Điện áp
          </div>
          <div className="mt-0.5 truncate font-mono text-xs font-bold tabular-nums text-emerald-400 sm:text-sm">
            {meters.v}
          </div>
        </div>
        <div className="rounded-xl border border-border/80 bg-[#060b16] p-2 text-center sm:p-2.5">
          <div className="truncate text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Dòng điện
          </div>
          <div className="mt-0.5 truncate font-mono text-xs font-bold tabular-nums text-sky-400 sm:text-sm">
            {meters.i}
          </div>
        </div>
        <div className="rounded-xl border border-border/80 bg-[#060b16] p-2 text-center sm:p-2.5">
          <div className="truncate text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Tần số
          </div>
          <div className="mt-0.5 truncate font-mono text-xs font-bold tabular-nums text-amber-400 sm:text-sm">
            {meters.f}
          </div>
        </div>
      </div>

      {/* Oscilloscope */}
      <div className="overflow-hidden rounded-xl border border-border/80 bg-[#040914]">
        <div className="flex items-center justify-between border-b border-border/70 bg-secondary/35 px-3 py-1.5 text-[10px] font-medium text-muted-foreground sm:text-[11px]">
          <span className="truncate">OSCILLOSCOPE CH1/CH2</span>
          <Badge
            variant="outline"
            className="shrink-0 border-emerald-500/40 bg-emerald-500/10 font-mono text-[10px] text-emerald-300"
          >
            {waveMode.toUpperCase()}
          </Badge>
        </div>
        <canvas
          ref={canvasRef}
          width={460}
          height={120}
          className="block h-[104px] w-full sm:h-[120px]"
        />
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
