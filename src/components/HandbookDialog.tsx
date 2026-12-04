import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DIAGNOSTIC_REF_TABLE,
  INSULATION_MATERIALS,
  LAPTOP_POWER_SEQUENCE,
  QUICK_SPECS_TABLE,
} from '@/data/referenceTables';
import type { Book } from '@/data/books';
import { cn } from '@/lib/utils';

interface HandbookDialogProps {
  book: Book;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const BAND1_OPTIONS = [
  { value: '1', label: 'Nâu (1)', color: '#78350f' },
  { value: '2', label: 'Đỏ (2)', color: '#ef4444' },
  { value: '3', label: 'Cam (3)', color: '#f97316' },
  { value: '4', label: 'Vàng (4)', color: '#eab308' },
  { value: '5', label: 'Lục (5)', color: '#22c55e' },
  { value: '6', label: 'Lam (6)', color: '#3b82f6' },
  { value: '7', label: 'Tím (7)', color: '#8b5cf6' },
  { value: '8', label: 'Xám (8)', color: '#64748b' },
  { value: '9', label: 'Trắng (9)', color: '#f8fafc' },
];

const BAND2_OPTIONS = [
  { value: '0', label: 'Đen (0)', color: '#090d16' },
  ...BAND1_OPTIONS,
];

const BAND3_OPTIONS = [
  { value: '1', label: 'Đen (×1)', color: '#090d16' },
  { value: '10', label: 'Nâu (×10)', color: '#78350f' },
  { value: '100', label: 'Đỏ (×100)', color: '#ef4444' },
  { value: '1000', label: 'Cam (×1k)', color: '#f97316' },
  { value: '10000', label: 'Vàng (×10k)', color: '#eab308' },
  { value: '100000', label: 'Lục (×100k)', color: '#22c55e' },
  { value: '1000000', label: 'Lam (×1M)', color: '#3b82f6' },
  { value: '0.1', label: 'Nhũ vàng (×0,1)', color: '#fbbf24' },
  { value: '0.01', label: 'Nhũ bạc (×0,01)', color: '#cbd5e1' },
];

const BAND4_OPTIONS = [
  { value: '±1%', label: 'Nâu (±1%)', color: '#78350f' },
  { value: '±2%', label: 'Đỏ (±2%)', color: '#ef4444' },
  { value: '±5%', label: 'Nhũ vàng (±5%)', color: '#fbbf24' },
  { value: '±10%', label: 'Nhũ bạc (±10%)', color: '#cbd5e1' },
];

export function HandbookDialog({ book, open, onOpenChange }: HandbookDialogProps) {
  const [b1, setB1] = useState('4');
  const [b2, setB2] = useState('7');
  const [b3, setB3] = useState('100');
  const [b4, setB4] = useState('±5%');
  const [refSection, setRefSection] = useState<'pan' | 'power' | 'specs'>('pan');

  const opt1 = BAND1_OPTIONS.find((o) => o.value === b1) ?? BAND1_OPTIONS[3];
  const opt2 = BAND2_OPTIONS.find((o) => o.value === b2) ?? BAND2_OPTIONS[7];
  const opt3 = BAND3_OPTIONS.find((o) => o.value === b3) ?? BAND3_OPTIONS[2];
  const opt4 = BAND4_OPTIONS.find((o) => o.value === b4) ?? BAND4_OPTIONS[2];

  const c1 = opt1.color;
  const c2 = opt2.color;
  const c3 = opt3.color;
  const c4 = opt4.color;

  const ohms = (Number(b1) * 10 + Number(b2)) * Number(b3);
  let formatted = `${ohms.toFixed(2).replace(/\.00$/, '')} Ω`;
  if (ohms >= 1_000_000) formatted = `${(ohms / 1_000_000).toFixed(2).replace(/\.00$/, '')} MΩ`;
  else if (ohms >= 1_000) formatted = `${(ohms / 1_000).toFixed(2).replace(/\.00$/, '')} kΩ`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[88dvh] w-[calc(100vw-1.5rem)] flex-col border-border bg-card p-4 text-card-foreground sm:max-w-2xl sm:p-6">
        <DialogHeader className="shrink-0 text-left">
          <DialogTitle className="text-sm font-bold sm:text-base">
            Sổ Tay — {book.title}
          </DialogTitle>
          <DialogDescription className="truncate text-xs text-muted-foreground">
            {book.profession} • {book.level}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="tab-formulas" className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <TabsList className="grid w-full shrink-0 grid-cols-4 bg-secondary/70">
            <TabsTrigger value="tab-formulas" className="px-1 text-[11px] sm:text-xs">
              Công thức
            </TabsTrigger>
            <TabsTrigger value="tab-quickref" className="px-1 text-[11px] sm:text-xs">
              Tra cứu
            </TabsTrigger>
            <TabsTrigger value="tab-resistor" className="px-1 text-[11px] sm:text-xs">
              Mã màu R
            </TabsTrigger>
            <TabsTrigger value="tab-materials" className="px-1 text-[11px] sm:text-xs">
              Cách điện
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tab-quickref" className="mt-3 space-y-3">
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {[
                { id: 'pan' as const, label: 'Pan bệnh & Bíp' },
                { id: 'power' as const, label: '5 Nguồn Laptop' },
                { id: 'specs' as const, label: 'BIOS / RAM / Pin' },
              ].map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setRefSection(sec.id)}
                  className={cn(
                    'shrink-0 cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                    refSection === sec.id
                      ? 'border-sky-400/60 bg-sky-500/15 text-sky-300'
                      : 'border-border/70 bg-secondary/40 text-muted-foreground hover:text-foreground'
                  )}
                >
                  {sec.label}
                </button>
              ))}
            </div>

            <div className="max-h-[54dvh] space-y-2 overflow-y-auto overscroll-contain pr-1">
              {refSection === 'pan' &&
                DIAGNOSTIC_REF_TABLE.map((item) => (
                  <div
                    key={item.symptom}
                    className="rounded-xl border border-border/80 bg-secondary/35 p-3 text-xs leading-relaxed"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-foreground">{item.symptom}</span>
                      <span className="shrink-0 rounded border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
                        {item.source}
                      </span>
                    </div>
                    <div className="mt-1 text-amber-300/90">
                      Nguyên nhân: {item.cause}
                    </div>
                    <div className="mt-0.5 text-muted-foreground">
                      Xử lý: {item.action}
                    </div>
                  </div>
                ))}

              {refSection === 'power' &&
                LAPTOP_POWER_SEQUENCE.map((rail) => (
                  <div
                    key={rail.step}
                    className="flex items-start gap-3 rounded-xl border border-border/80 bg-secondary/35 p-3 text-xs"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-sky-500/15 font-mono text-xs font-bold text-sky-300">
                      {rail.step}
                    </span>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="font-semibold text-foreground">{rail.name}</span>
                        <span className="font-mono text-[11px] font-semibold text-emerald-400">
                          {rail.voltage}
                        </span>
                      </div>
                      <p className="leading-relaxed text-muted-foreground">{rail.note}</p>
                    </div>
                  </div>
                ))}

              {refSection === 'specs' &&
                QUICK_SPECS_TABLE.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 rounded-xl border border-border/80 bg-secondary/35 px-3 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-card px-1.5 py-0.5 font-mono text-[10px] text-sky-400">
                        {spec.category}
                      </span>
                      <span className="text-foreground/90">{spec.label}</span>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-emerald-300">
                      {spec.value}
                    </span>
                  </div>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="tab-resistor" className="mt-3 max-h-[60dvh] space-y-3 overflow-y-auto overscroll-contain pr-1">
            <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-[#060b16] p-4">
              <svg className="h-auto w-full max-w-[260px]" viewBox="0 0 300 70">
                <line x1="20" y1="35" x2="280" y2="35" stroke="#94a3b8" strokeWidth="4" />
                <rect x="75" y="15" width="150" height="40" rx="12" fill="#d6b483" stroke="#78350f" strokeWidth="2" />
                <rect x="98" y="15" width="12" height="40" fill={c1} />
                <rect x="124" y="15" width="12" height="40" fill={c2} />
                <rect x="150" y="15" width="12" height="40" fill={c3} />
                <rect x="192" y="15" width="12" height="40" fill={c4} />
              </svg>
              <div className="mt-2 font-mono text-xl font-extrabold text-emerald-400">
                {formatted} {b4}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">Vòng 1 (Chữ số 1)</label>
                <Select value={b1} onValueChange={(v) => v && setB1(v)}>
                  <SelectTrigger className="w-full bg-secondary/50 text-xs">
                    <SelectValue>{opt1.label}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {BAND1_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <span
                          className="inline-block size-2.5 rounded-full border border-white/20"
                          style={{ backgroundColor: opt.color }}
                        />
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">Vòng 2 (Chữ số 2)</label>
                <Select value={b2} onValueChange={(v) => v && setB2(v)}>
                  <SelectTrigger className="w-full bg-secondary/50 text-xs">
                    <SelectValue>{opt2.label}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {BAND2_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <span
                          className="inline-block size-2.5 rounded-full border border-white/20"
                          style={{ backgroundColor: opt.color }}
                        />
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">Vòng 3 (Hệ số nhân)</label>
                <Select value={b3} onValueChange={(v) => v && setB3(v)}>
                  <SelectTrigger className="w-full bg-secondary/50 text-xs">
                    <SelectValue>{opt3.label}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {BAND3_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <span
                          className="inline-block size-2.5 rounded-full border border-white/20"
                          style={{ backgroundColor: opt.color }}
                        />
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">Vòng 4 (Sai số)</label>
                <Select value={b4} onValueChange={(v) => v && setB4(v)}>
                  <SelectTrigger className="w-full bg-secondary/50 text-xs">
                    <SelectValue>{opt4.label}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {BAND4_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <span
                          className="inline-block size-2.5 rounded-full border border-white/20"
                          style={{ backgroundColor: opt.color }}
                        />
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tab-materials" className="mt-3">
            <div className="max-h-[60dvh] overflow-auto overscroll-contain rounded-xl border border-border">
              <Table className="min-w-[520px]">
                <TableHeader className="bg-secondary/60">
                  <TableRow>
                    <TableHead>Vật liệu</TableHead>
                    <TableHead>Độ bền điện (kV/mm)</TableHead>
                    <TableHead>Nhiệt độ chịu (°C)</TableHead>
                    <TableHead>Hằng số điện môi</TableHead>
                    <TableHead>Ứng dụng chính</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {INSULATION_MATERIALS.map((m) => (
                    <TableRow key={m.name}>
                      <TableCell className="font-semibold">{m.name}</TableCell>
                      <TableCell className="font-mono text-sky-400">{m.strength}</TableCell>
                      <TableCell className="font-mono text-amber-400">{m.temp}</TableCell>
                      <TableCell className="font-mono text-emerald-400">{m.eps}</TableCell>
                      <TableCell className="text-muted-foreground">{m.app}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="tab-formulas" className="mt-3">
            <div className="max-h-[60dvh] overflow-y-auto overscroll-contain pr-1">
              {book.formulas.length > 0 ? (
                <div className="space-y-2.5 pb-1">
                  {book.formulas.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-border/80 border-l-2 border-l-sky-400 bg-secondary/40 p-3 text-sm leading-relaxed text-foreground/90"
                    >
                      <strong className="text-sky-300">{item.title}:</strong> {item.text}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-border bg-secondary/30 p-6 text-center text-sm text-muted-foreground">
                  Chưa có bảng tóm tắt công thức cho giáo trình này.
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
