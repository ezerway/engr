import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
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

const DIGIT_OPTIONS = [
  { value: '0', label: 'Đen (0)', color: '#090d16' },
  ...BAND1_OPTIONS,
];

const MULT_OPTIONS = [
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

const TOL_OPTIONS = [
  { value: '±1%', label: 'Nâu (±1%)', color: '#78350f' },
  { value: '±2%', label: 'Đỏ (±2%)', color: '#ef4444' },
  { value: '±0.5%', label: 'Lục (±0.5%)', color: '#22c55e' },
  { value: '±5%', label: 'Nhũ vàng (±5%)', color: '#fbbf24' },
  { value: '±10%', label: 'Nhũ bạc (±10%)', color: '#cbd5e1' },
];

function formatOhms(ohms: number): string {
  if (ohms >= 1_000_000) return `${(ohms / 1_000_000).toFixed(2).replace(/\.?0+$/, '')} MΩ`;
  if (ohms >= 1_000) return `${(ohms / 1_000).toFixed(2).replace(/\.?0+$/, '')} kΩ`;
  return `${ohms.toFixed(2).replace(/\.?0+$/, '')} Ω`;
}

export function HandbookDialog({ book, open, onOpenChange }: HandbookDialogProps) {
  // Resistor 4/5 band state
  const [bandCount, setBandCount] = useState<4 | 5>(4);
  const [b1, setB1] = useState('4');
  const [b2, setB2] = useState('7');
  const [b3Digit, setB3Digit] = useState('0');
  const [bMult, setBMult] = useState('100');
  const [bTol, setBTol] = useState('±5%');

  // Search & quickref state
  const [formulaQuery, setFormulaQuery] = useState('');
  const [refQuery, setRefQuery] = useState('');
  const [refSection, setRefSection] = useState<'pan' | 'power' | 'specs'>('pan');

  // EE Quick Calculators state
  const [ohmV, setOhmV] = useState('12');
  const [ohmR, setOhmR] = useState('470');
  const [ledVs, setLedVs] = useState('5');
  const [ledVf, setLedVf] = useState('2.0');
  const [ledIf, setLedIf] = useState('20');
  const [rcR, setRcR] = useState('10');
  const [rcC, setRcC] = useState('100');

  const opt1 = BAND1_OPTIONS.find((o) => o.value === b1) ?? BAND1_OPTIONS[3];
  const opt2 = DIGIT_OPTIONS.find((o) => o.value === b2) ?? DIGIT_OPTIONS[7];
  const opt3Digit = DIGIT_OPTIONS.find((o) => o.value === b3Digit) ?? DIGIT_OPTIONS[0];
  const optMult = MULT_OPTIONS.find((o) => o.value === bMult) ?? MULT_OPTIONS[2];
  const optTol = TOL_OPTIONS.find((o) => o.value === bTol) ?? TOL_OPTIONS[3];

  const ohms =
    bandCount === 4
      ? (Number(b1) * 10 + Number(b2)) * Number(bMult)
      : (Number(b1) * 100 + Number(b2) * 10 + Number(b3Digit)) * Number(bMult);
  const formattedOhms = formatOhms(ohms);

  const filteredFormulas = useMemo(() => {
    const q = formulaQuery.trim().toLowerCase();
    if (!q) return book.formulas;
    return book.formulas.filter(
      (f) => f.title.toLowerCase().includes(q) || f.text.toLowerCase().includes(q)
    );
  }, [book.formulas, formulaQuery]);

  const filteredPan = useMemo(() => {
    const q = refQuery.trim().toLowerCase();
    if (!q) return DIAGNOSTIC_REF_TABLE;
    return DIAGNOSTIC_REF_TABLE.filter(
      (i) =>
        i.symptom.toLowerCase().includes(q) ||
        i.cause.toLowerCase().includes(q) ||
        i.action.toLowerCase().includes(q) ||
        i.source.toLowerCase().includes(q)
    );
  }, [refQuery]);

  const filteredPower = useMemo(() => {
    const q = refQuery.trim().toLowerCase();
    if (!q) return LAPTOP_POWER_SEQUENCE;
    return LAPTOP_POWER_SEQUENCE.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.voltage.toLowerCase().includes(q) ||
        r.note.toLowerCase().includes(q)
    );
  }, [refQuery]);

  const filteredSpecs = useMemo(() => {
    const q = refQuery.trim().toLowerCase();
    if (!q) return QUICK_SPECS_TABLE;
    return QUICK_SPECS_TABLE.filter(
      (s) =>
        s.category.toLowerCase().includes(q) ||
        s.label.toLowerCase().includes(q) ||
        s.value.toLowerCase().includes(q)
    );
  }, [refQuery]);

  // Derived calculator values
  const vNum = Math.max(0, Number(ohmV) || 0);
  const rNum = Math.max(0.0001, Number(ohmR) || 0);
  const iMa = (vNum / rNum) * 1000;
  const pW = (vNum * vNum) / rNum;

  const vsNum = Math.max(0, Number(ledVs) || 0);
  const vfNum = Math.max(0, Number(ledVf) || 0);
  const ifMa = Math.max(0.1, Number(ledIf) || 1);
  const rLed = vsNum > vfNum ? ((vsNum - vfNum) / (ifMa / 1000)) : 0;
  const pLedR = vsNum > vfNum ? (vsNum - vfNum) * (ifMa / 1000) : 0;

  const rcROhms = Math.max(0.001, (Number(rcR) || 0) * 1000);
  const rcCFarads = Math.max(1e-12, (Number(rcC) || 0) * 1e-9);
  const fcHz = 1 / (2 * Math.PI * rcROhms * rcCFarads);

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
          <TabsList className="grid w-full shrink-0 grid-cols-5 bg-secondary/70">
            <TabsTrigger value="tab-formulas" className="px-1 text-[10px] sm:text-xs">
              Công thức
            </TabsTrigger>
            <TabsTrigger value="tab-quickref" className="px-1 text-[10px] sm:text-xs">
              Tra cứu
            </TabsTrigger>
            <TabsTrigger value="tab-resistor" className="px-1 text-[10px] sm:text-xs">
              Mã màu R
            </TabsTrigger>
            <TabsTrigger value="tab-calc" className="px-1 text-[10px] sm:text-xs">
              Tính nhanh
            </TabsTrigger>
            <TabsTrigger value="tab-materials" className="px-1 text-[10px] sm:text-xs">
              Cách điện
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Formulas + Search */}
          <TabsContent value="tab-formulas" className="mt-3 space-y-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={formulaQuery}
                onChange={(e) => setFormulaQuery(e.target.value)}
                placeholder="Lọc nhanh công thức, quy tắc..."
                className="h-8 bg-secondary/40 pl-8 text-xs"
              />
            </div>
            <div className="max-h-[54dvh] overflow-y-auto overscroll-contain pr-1">
              {filteredFormulas.length > 0 ? (
                <div className="space-y-2.5 pb-1">
                  {filteredFormulas.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-border/80 border-l-2 border-l-sky-400 bg-secondary/40 p-3 text-xs leading-relaxed text-foreground/90 sm:text-sm"
                    >
                      <strong className="text-sky-400">{item.title}:</strong> {item.text}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-border bg-secondary/30 p-6 text-center text-xs text-muted-foreground">
                  Không tìm thấy công thức phù hợp.
                </div>
              )}
            </div>
          </TabsContent>

          {/* Tab 2: Quick Reference + Search */}
          <TabsContent value="tab-quickref" className="mt-3 space-y-2.5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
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
                        ? 'border-sky-400/60 bg-sky-500/15 text-sky-400'
                        : 'border-border/70 bg-secondary/40 text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-48">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={refQuery}
                  onChange={(e) => setRefQuery(e.target.value)}
                  placeholder="Tìm triệu chứng, mã..."
                  className="h-8 bg-secondary/40 pl-8 text-xs"
                />
              </div>
            </div>

            <div className="max-h-[50dvh] space-y-2 overflow-y-auto overscroll-contain pr-1">
              {refSection === 'pan' &&
                (filteredPan.length > 0 ? (
                  filteredPan.map((item) => (
                    <div
                      key={item.symptom}
                      className="rounded-xl border border-border/80 bg-secondary/35 p-3 text-xs leading-relaxed"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-foreground">{item.symptom}</span>
                        <span className="shrink-0 rounded border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.5 font-mono text-[10px] text-sky-400">
                          {item.source}
                        </span>
                      </div>
                      <div className="mt-1 text-amber-500 dark:text-amber-300/90">
                        Nguyên nhân: {item.cause}
                      </div>
                      <div className="mt-0.5 text-muted-foreground">
                        Xử lý: {item.action}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="py-6 text-center text-xs text-muted-foreground">Không có kết quả.</p>
                ))}

              {refSection === 'power' &&
                (filteredPower.length > 0 ? (
                  filteredPower.map((rail) => (
                    <div
                      key={rail.step}
                      className="flex items-start gap-3 rounded-xl border border-border/80 bg-secondary/35 p-3 text-xs"
                    >
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-sky-500/15 font-mono text-xs font-bold text-sky-400">
                        {rail.step}
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="font-semibold text-foreground">{rail.name}</span>
                          <span className="font-mono text-[11px] font-semibold text-emerald-500 dark:text-emerald-400">
                            {rail.voltage}
                          </span>
                        </div>
                        <p className="leading-relaxed text-muted-foreground">{rail.note}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="py-6 text-center text-xs text-muted-foreground">Không có kết quả.</p>
                ))}

              {refSection === 'specs' &&
                (filteredSpecs.length > 0 ? (
                  filteredSpecs.map((spec) => (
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
                      <span className="font-mono text-[11px] font-semibold text-emerald-500 dark:text-emerald-300">
                        {spec.value}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="py-6 text-center text-xs text-muted-foreground">Không có kết quả.</p>
                ))}
            </div>
          </TabsContent>

          {/* Tab 3: Resistor 4 & 5 Bands */}
          <TabsContent
            value="tab-resistor"
            className="mt-3 max-h-[60dvh] space-y-3 overflow-y-auto overscroll-contain pr-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Chế độ điện trở</span>
              <div className="inline-flex rounded-lg border border-border bg-secondary/50 p-0.5 text-xs">
                {([4, 5] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setBandCount(cnt)}
                    className={cn(
                      'cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors',
                      bandCount === cnt
                        ? 'bg-sky-500 text-slate-950'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {cnt} vòng màu
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-[#060b16] p-4">
              <svg className="h-auto w-full max-w-[270px]" viewBox="0 0 300 70">
                <line x1="20" y1="35" x2="280" y2="35" stroke="#94a3b8" strokeWidth="4" />
                <rect
                  x="70"
                  y="15"
                  width="160"
                  height="40"
                  rx="12"
                  fill={bandCount === 5 ? '#38bdf8' : '#d6b483'}
                  fillOpacity={bandCount === 5 ? 0.25 : 1}
                  stroke={bandCount === 5 ? '#38bdf8' : '#78350f'}
                  strokeWidth="2"
                />
                <rect x="92" y="15" width="12" height="40" fill={opt1.color} />
                <rect x="116" y="15" width="12" height="40" fill={opt2.color} />
                {bandCount === 5 ? (
                  <>
                    <rect x="140" y="15" width="12" height="40" fill={opt3Digit.color} />
                    <rect x="164" y="15" width="12" height="40" fill={optMult.color} />
                    <rect x="198" y="15" width="12" height="40" fill={optTol.color} />
                  </>
                ) : (
                  <>
                    <rect x="144" y="15" width="12" height="40" fill={optMult.color} />
                    <rect x="192" y="15" width="12" height="40" fill={optTol.color} />
                  </>
                )}
              </svg>
              <div className="mt-2 font-mono text-xl font-extrabold text-emerald-400">
                {formattedOhms} {bTol}
              </div>
            </div>

            <div
              className={cn(
                'grid grid-cols-2 gap-2.5',
                bandCount === 5 ? 'sm:grid-cols-5' : 'sm:grid-cols-4'
              )}
            >
              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Vòng 1</label>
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

              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Vòng 2</label>
                <Select value={b2} onValueChange={(v) => v && setB2(v)}>
                  <SelectTrigger className="w-full bg-secondary/50 text-xs">
                    <SelectValue>{opt2.label}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {DIGIT_OPTIONS.map((opt) => (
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

              {bandCount === 5 && (
                <div className="space-y-1">
                  <label className="text-[11px] text-muted-foreground">Vòng 3</label>
                  <Select value={b3Digit} onValueChange={(v) => v && setB3Digit(v)}>
                    <SelectTrigger className="w-full bg-secondary/50 text-xs">
                      <SelectValue>{opt3Digit.label}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {DIGIT_OPTIONS.map((opt) => (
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
              )}

              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Hệ số nhân</label>
                <Select value={bMult} onValueChange={(v) => v && setBMult(v)}>
                  <SelectTrigger className="w-full bg-secondary/50 text-xs">
                    <SelectValue>{optMult.label}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {MULT_OPTIONS.map((opt) => (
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

              <div className="space-y-1">
                <label className="text-[11px] text-muted-foreground">Sai số</label>
                <Select value={bTol} onValueChange={(v) => v && setBTol(v)}>
                  <SelectTrigger className="w-full bg-secondary/50 text-xs">
                    <SelectValue>{optTol.label}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {TOL_OPTIONS.map((opt) => (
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

          {/* Tab 4: EE Quick Calculators */}
          <TabsContent
            value="tab-calc"
            className="mt-3 max-h-[60dvh] space-y-3 overflow-y-auto overscroll-contain pr-1"
          >
            {/* Ohm & Power */}
            <div className="rounded-xl border border-border/80 bg-secondary/35 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-foreground">Định luật Ohm &amp; Công suất</h4>
                <span className="font-mono text-[10px] text-sky-400">I = U/R • P = U²/R</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] text-muted-foreground">Điện áp U (V)</label>
                  <Input
                    type="number"
                    min="0"
                    step="0.1"
                    value={ohmV}
                    onChange={(e) => setOhmV(e.target.value)}
                    className="mt-1 h-8 bg-card font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground">Điện trở R (Ω)</label>
                  <Input
                    type="number"
                    min="0.1"
                    step="1"
                    value={ohmR}
                    onChange={(e) => setOhmR(e.target.value)}
                    className="mt-1 h-8 bg-card font-mono text-xs"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-3 rounded-lg bg-card/80 px-3 py-2 font-mono text-xs">
                <span className="text-emerald-500 dark:text-emerald-400">
                  I = {iMa >= 1000 ? `${(iMa / 1000).toFixed(2)} A` : `${iMa.toFixed(2)} mA`}
                </span>
                <span className="text-amber-500 dark:text-amber-400">
                  P = {pW < 1 ? `${(pW * 1000).toFixed(1)} mW` : `${pW.toFixed(2)} W`}
                </span>
              </div>
            </div>

            {/* LED Resistor */}
            <div className="rounded-xl border border-border/80 bg-secondary/35 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-foreground">Điện trở hạn dòng LED</h4>
                <span className="font-mono text-[10px] text-sky-400">R = (Vs - Vf) / If</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[11px] text-muted-foreground">Nguồn Vs (V)</label>
                  <Input
                    type="number"
                    min="0"
                    step="0.1"
                    value={ledVs}
                    onChange={(e) => setLedVs(e.target.value)}
                    className="mt-1 h-8 bg-card font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground">Áp LED Vf (V)</label>
                  <Input
                    type="number"
                    min="0"
                    step="0.1"
                    value={ledVf}
                    onChange={(e) => setLedVf(e.target.value)}
                    className="mt-1 h-8 bg-card font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground">Dòng If (mA)</label>
                  <Input
                    type="number"
                    min="1"
                    step="1"
                    value={ledIf}
                    onChange={(e) => setLedIf(e.target.value)}
                    className="mt-1 h-8 bg-card font-mono text-xs"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-3 rounded-lg bg-card/80 px-3 py-2 font-mono text-xs">
                <span className="text-emerald-500 dark:text-emerald-400">
                  R ≥ {rLed > 0 ? formatOhms(rLed) : 'Vs phải > Vf'}
                </span>
                {rLed > 0 && (
                  <span className="text-amber-500 dark:text-amber-400">
                    P(R) = {(pLedR * 1000).toFixed(0)} mW
                  </span>
                )}
              </div>
            </div>

            {/* RC Cutoff Frequency */}
            <div className="rounded-xl border border-border/80 bg-secondary/35 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-foreground">Tần số cắt mạch lọc RC</h4>
                <span className="font-mono text-[10px] text-sky-400">fc = 1 / (2πRC)</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] text-muted-foreground">Điện trở R (kΩ)</label>
                  <Input
                    type="number"
                    min="0.01"
                    step="0.5"
                    value={rcR}
                    onChange={(e) => setRcR(e.target.value)}
                    className="mt-1 h-8 bg-card font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-muted-foreground">Tụ điện C (nF)</label>
                  <Input
                    type="number"
                    min="0.01"
                    step="1"
                    value={rcC}
                    onChange={(e) => setRcC(e.target.value)}
                    className="mt-1 h-8 bg-card font-mono text-xs"
                  />
                </div>
              </div>
              <div className="rounded-lg bg-card/80 px-3 py-2 font-mono text-xs text-emerald-500 dark:text-emerald-400">
                fc ={' '}
                {fcHz >= 1_000_000
                  ? `${(fcHz / 1_000_000).toFixed(2)} MHz`
                  : fcHz >= 1_000
                    ? `${(fcHz / 1_000).toFixed(2)} kHz`
                    : `${fcHz.toFixed(2)} Hz`}
              </div>
            </div>
          </TabsContent>

          {/* Tab 5: Insulation Materials */}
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
                      <TableCell className="font-mono text-sky-500 dark:text-sky-400">{m.strength}</TableCell>
                      <TableCell className="font-mono text-amber-500 dark:text-amber-400">{m.temp}</TableCell>
                      <TableCell className="font-mono text-emerald-500 dark:text-emerald-400">{m.eps}</TableCell>
                      <TableCell className="text-muted-foreground">{m.app}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
