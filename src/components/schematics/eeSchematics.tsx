import React from 'react';
import type { CircuitType } from '@/data/types';

export type SchematicRenderer = (sliderVal: number, glow: string) => React.ReactNode;

type EeCircuitType = Extract<
  CircuitType,
  | 'pcb-material'
  | 'semiconductor-pn'
  | 'passive-rc'
  | 'bjt-bias'
  | 'mosfet-d'
  | 'ic-pinout'
  | 'amp-ec'
  | 'darlington'
  | 'cascode'
  | 'diff-amp'
  | 'schmitt'
  | 'astable-bjt'
  | 'oscillator-lc'
  | 'phase-shift'
  | 'reg-linear'
  | 'reg-feedback'
  | 'push-pull'
>;

export const EE_SCHEMATICS: Record<EeCircuitType, SchematicRenderer> = {
  'pcb-material': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="30" y="25" width="300" height="125" rx="10" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
      <path d="M55 60 H145 L170 85 H295" stroke="#fbbf24" strokeWidth="4" fill="none" />
      <path d="M55 115 H190 L215 95 H295" stroke="#fbbf24" strokeWidth="4" fill="none" />
      <circle cx="55" cy="60" r="6" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
      <circle cx="295" cy="85" r="6" fill="#e2e8f0" stroke="#0f172a" strokeWidth="2" />
      <rect x="135" y="42" width="44" height="22" rx="4" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <text x="157" y="57" fill="#f8fafc" fontSize="10" fontFamily="monospace" textAnchor="middle">99C</text>
      <text x="180" y="140" fill="#a7f3d0" fontSize="11" fontFamily="monospace" textAnchor="middle">
        PCB Ép Nhiệt Nhiều Lớp • Hàn RoHS ({sliderVal}°C)
      </text>
    </svg>
  ),

  'semiconductor-pn': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="55" y="45" width="125" height="75" fill="rgba(244,63,94,0.2)" stroke="#f43f5e" strokeWidth="2" />
      <rect x="180" y="45" width="125" height="75" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" strokeWidth="2" />
      <text x="115" y="68" fill="#fda4af" fontSize="12" fontWeight="bold" textAnchor="middle">Bán dẫn P (In)</text>
      <text x="242" y="68" fill="#7dd3fc" fontSize="12" fontWeight="bold" textAnchor="middle">Bán dẫn N</text>
      <text x="115" y="95" fill="#fecdd3" fontSize="11" fontFamily="monospace" textAnchor="middle">+ + Lỗ trống →</text>
      <text x="242" y="95" fill="#bae6fd" fontSize="11" fontFamily="monospace" textAnchor="middle">← Điện tử - -</text>
      <line x1="70" y1="25" x2="290" y2="25" stroke="#f59e0b" strokeWidth="2" />
      <text x="180" y="18" fill="#fbbf24" fontSize="11" fontFamily="monospace" textAnchor="middle">
        Chiều điện trường E = {sliderVal} V/cm →
      </text>
      <text x="180" y="145" fill="#94a3b8" fontSize="11" fontFamily="monospace" textAnchor="middle">
        Lỗ trống cùng chiều E • Điện tử ngược chiều E
      </text>
    </svg>
  ),

  'passive-rc': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <line x1="30" y1="75" x2="95" y2="75" stroke="#94a3b8" strokeWidth="2.5" />
      <rect x="95" y="60" width="70" height="30" rx="5" fill="#d6b483" stroke="#92400e" strokeWidth="2" />
      <rect x="108" y="60" width="7" height="30" fill="#eab308" />
      <rect x="122" y="60" width="7" height="30" fill="#8b5cf6" />
      <rect x="136" y="60" width="7" height="30" fill="#ef4444" />
      <rect x="150" y="60" width="7" height="30" fill="#fbbf24" />
      <line x1="165" y1="75" x2="235" y2="75" stroke="#94a3b8" strokeWidth="2.5" />
      <line x1="235" y1="50" x2="235" y2="100" stroke="#38bdf8" strokeWidth="4" />
      <line x1="250" y1="50" x2="250" y2="100" stroke="#38bdf8" strokeWidth="4" />
      <line x1="250" y1="75" x2="320" y2="75" stroke="#94a3b8" strokeWidth="2.5" />
      <text x="130" y="45" fill="#fbbf24" fontSize="11" fontFamily="monospace" textAnchor="middle">R = {sliderVal} kΩ</text>
      <text x="242" y="38" fill="#38bdf8" fontSize="11" fontFamily="monospace" textAnchor="middle">C (Kiểm tra rò/chập)</text>
      <text x="180" y="140" fill="#94a3b8" fontSize="11" fontFamily="monospace" textAnchor="middle">Mạch R-C &amp; Thang đo VOM x10kΩ</text>
    </svg>
  ),

  'bjt-bias': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <line x1="60" y1="20" x2="300" y2="20" stroke="#f43f5e" strokeWidth="2.5" />
      <text x="310" y="24" fill="#f43f5e" fontSize="11" fontFamily="monospace">+Vcc</text>
      <rect x="115" y="35" width="16" height="40" fill="none" stroke="#38bdf8" strokeWidth="2" />
      <line x1="123" y1="20" x2="123" y2="35" stroke="#94a3b8" strokeWidth="2" />
      <line x1="123" y1="75" x2="123" y2="95" stroke="#94a3b8" strokeWidth="2" />
      <text x="85" y="60" fill="#38bdf8" fontSize="10" fontFamily="monospace">Rđt={sliderVal}k</text>
      <rect x="212" y="35" width="16" height="40" fill="none" stroke="#10b981" strokeWidth="2" />
      <line x1="220" y1="20" x2="220" y2="35" stroke="#94a3b8" strokeWidth="2" />
      <line x1="220" y1="75" x2="220" y2="90" stroke="#94a3b8" strokeWidth="2" />
      <text x="248" y="60" fill="#10b981" fontSize="10" fontFamily="monospace">Rc</text>
      <circle cx="205" cy="105" r="24" fill="rgba(56,189,248,0.1)" stroke="#f8fafc" strokeWidth="2" />
      <line x1="196" y1="92" x2="196" y2="118" stroke="#f8fafc" strokeWidth="3" />
      <line x1="123" y1="95" x2="196" y2="105" stroke="#94a3b8" strokeWidth="2" />
      <line x1="196" y1="98" x2="220" y2="90" stroke="#94a3b8" strokeWidth="2" />
      <line x1="196" y1="112" x2="220" y2="125" stroke="#94a3b8" strokeWidth="2" />
      <line x1="220" y1="125" x2="220" y2="152" stroke="#94a3b8" strokeWidth="2" />
      <line x1="205" y1="152" x2="235" y2="152" stroke="#94a3b8" strokeWidth="2.5" />
      <text x="70" y="135" fill="#94a3b8" fontSize="10" fontFamily="monospace">Định thiên chân B (Vbe ≈ 0.65V)</text>
    </svg>
  ),

  'mosfet-d': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="110" y="55" width="140" height="65" rx="6" fill="rgba(139,92,246,0.18)" stroke="#a78bfa" strokeWidth="2" />
      <rect x="135" y="42" width="90" height="13" fill="#38bdf8" />
      <text x="180" y="34" fill="#38bdf8" fontSize="11" fontFamily="monospace" textAnchor="middle">Cực cửa G (Cách điện SiO2)</text>
      <text x="90" y="90" fill="#f8fafc" fontSize="12" fontWeight="bold">S (0V)</text>
      <text x="260" y="90" fill="#10b981" fontSize="12" fontWeight="bold">D (+Vds)</text>
      <path d="M125 86 H235" stroke="#10b981" strokeWidth="3" strokeDasharray="6 4" />
      <text x="180" y="106" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle">Kênh dẫn sẵn (DMOSFET)</text>
      <text x="180" y="148" fill="#94a3b8" fontSize="11" fontFamily="monospace" textAnchor="middle">
        Nhiệt độ: {sliderVal}°C • Cực S nối đế &amp; mass
      </text>
    </svg>
  ),

  'ic-pinout': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="130" y="25" width="100" height="125" rx="6" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
      <polygon points="130,25 148,25 130,43" fill="#060b16" />
      <circle cx="152" cy="42" r="5" fill="#38bdf8" />
      <text x="180" y="92" fill="#f8fafc" fontSize="12" fontFamily="monospace" textAnchor="middle">IC {sliderVal} PIN</text>
      <text x="112" y="55" fill="#10b981" fontSize="11" fontFamily="monospace">1</text>
      <text x="112" y="80" fill="#10b981" fontSize="11" fontFamily="monospace">2</text>
      <text x="112" y="105" fill="#10b981" fontSize="11" fontFamily="monospace">3</text>
      <text x="112" y="130" fill="#10b981" fontSize="11" fontFamily="monospace">4</text>
      <text x="242" y="130" fill="#38bdf8" fontSize="11" fontFamily="monospace">5</text>
      <text x="242" y="105" fill="#38bdf8" fontSize="11" fontFamily="monospace">6</text>
      <text x="242" y="80" fill="#38bdf8" fontSize="11" fontFamily="monospace">7</text>
      <text x="242" y="55" fill="#38bdf8" fontSize="11" fontFamily="monospace">8</text>
      <text x="180" y="165" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
        Đếm ngược chiều kim đồng hồ từ đầu vát / dấu chấm
      </text>
    </svg>
  ),

  'amp-ec': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <line x1="65" y1="20" x2="295" y2="20" stroke="#f43f5e" strokeWidth="2.2" />
      <text x="305" y="24" fill="#f43f5e" fontSize="10" fontFamily="monospace">+Vcc</text>
      {/* Input C1 */}
      <text x="34" y="96" fill="#38bdf8" fontSize="10" fontFamily="monospace">Vi</text>
      <line x1="48" y1="92" x2="72" y2="92" stroke="#38bdf8" strokeWidth="2" />
      <line x1="72" y1="80" x2="72" y2="104" stroke="#38bdf8" strokeWidth="2.5" />
      <line x1="80" y1="80" x2="80" y2="104" stroke="#38bdf8" strokeWidth="2.5" />
      <line x1="80" y1="92" x2="176" y2="92" stroke="#94a3b8" strokeWidth="2" />
      {/* Voltage divider R1/R2 */}
      <line x1="120" y1="20" x2="120" y2="40" stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="113" y="40" width="14" height="32" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
      <line x1="120" y1="72" x2="120" y2="106" stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="113" y="106" width="14" height="30" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.6" />
      <line x1="120" y1="136" x2="120" y2="152" stroke="#94a3b8" strokeWidth="1.8" />
      <text x="96" y="60" fill="#7dd3fc" fontSize="9" fontFamily="monospace">R1</text>
      <text x="96" y="125" fill="#7dd3fc" fontSize="9" fontFamily="monospace">R2</text>
      {/* Rc + BJT + Re */}
      <line x1="205" y1="20" x2="205" y2="34" stroke="#94a3b8" strokeWidth="2" />
      <rect x="197" y="34" width="16" height="32" fill="#0f172a" stroke="#10b981" strokeWidth="1.8" />
      <text x="220" y="54" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">Rc</text>
      <line x1="205" y1="66" x2="205" y2="80" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="192" cy="92" r="21" fill="rgba(16,185,129,0.08)" stroke={glow} strokeWidth="2" />
      <line x1="184" y1="80" x2="184" y2="104" stroke="#f8fafc" strokeWidth="2.8" />
      <line x1="184" y1="86" x2="205" y2="78" stroke="#94a3b8" strokeWidth="2" />
      <line x1="184" y1="98" x2="205" y2="108" stroke="#94a3b8" strokeWidth="2" />
      <line x1="205" y1="108" x2="205" y2="118" stroke="#94a3b8" strokeWidth="2" />
      <rect x="198" y="118" width="14" height="24" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.6" />
      <text x="219" y="134" fill="#fde68a" fontSize="9" fontFamily="monospace">Re</text>
      <line x1="205" y1="142" x2="205" y2="152" stroke="#94a3b8" strokeWidth="2" />
      <line x1="95" y1="152" x2="245" y2="152" stroke="#64748b" strokeWidth="2" />
      {/* Output C2 */}
      <line x1="205" y1="72" x2="262" y2="72" stroke="#10b981" strokeWidth="2" />
      <line x1="262" y1="61" x2="262" y2="83" stroke="#10b981" strokeWidth="2.5" />
      <line x1="270" y1="61" x2="270" y2="83" stroke="#10b981" strokeWidth="2.5" />
      <line x1="270" y1="72" x2="306" y2="72" stroke="#10b981" strokeWidth="2" />
      <text x="316" y="76" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">Vo</text>
      <text x="292" y="96" fill="#fde68a" fontSize="9" fontFamily="monospace" textAnchor="middle">Đảo pha 180°</text>
      <text x="180" y="168" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Khuếch đại E-C (Chế độ A) • Tham số: {sliderVal}
      </text>
    </svg>
  ),

  darlington: (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="26" y="18" width="308" height="138" rx="10" fill="#091124" stroke="#38bdf8" strokeWidth="1.8" />
      <line x1="150" y1="32" x2="255" y2="32" stroke="#f43f5e" strokeWidth="2.2" />
      <text x="266" y="36" fill="#f43f5e" fontSize="10" fontFamily="monospace">+Vcc (C chung)</text>
      {/* Q1 */}
      <circle cx="130" cy="76" r="22" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="2" />
      <line x1="122" y1="64" x2="122" y2="88" stroke="#f8fafc" strokeWidth="2.6" />
      <line x1="64" y1="76" x2="122" y2="76" stroke="#38bdf8" strokeWidth="2" />
      <text x="48" y="80" fill="#7dd3fc" fontSize="10" fontWeight="bold" fontFamily="monospace">B1</text>
      <line x1="122" y1="70" x2="150" y2="54" stroke="#94a3b8" strokeWidth="2" />
      <line x1="150" y1="54" x2="150" y2="32" stroke="#94a3b8" strokeWidth="2" />
      <line x1="122" y1="82" x2="150" y2="98" stroke="#10b981" strokeWidth="2" />
      <text x="128" y="48" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace" textAnchor="middle">Q1 (β1)</text>
      {/* Link E1 -> B2 */}
      <line x1="150" y1="98" x2="208" y2="98" stroke="#10b981" strokeWidth="2.2" />
      <text x="178" y="92" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace" textAnchor="middle">E1 → B2</text>
      {/* Q2 */}
      <circle cx="216" cy="98" r="24" fill="rgba(16,185,129,0.12)" stroke={glow} strokeWidth="2.2" />
      <line x1="208" y1="84" x2="208" y2="112" stroke="#f8fafc" strokeWidth="2.8" />
      <line x1="208" y1="91" x2="238" y2="74" stroke="#94a3b8" strokeWidth="2" />
      <line x1="238" y1="74" x2="238" y2="32" stroke="#94a3b8" strokeWidth="2" />
      <line x1="208" y1="106" x2="238" y2="126" stroke="#f59e0b" strokeWidth="2.2" />
      <line x1="238" y1="126" x2="238" y2="138" stroke="#f59e0b" strokeWidth="2.2" />
      <text x="275" y="102" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">Q2 (β2={sliderVal})</text>
      <text x="260" y="135" fill="#fde68a" fontSize="10" fontWeight="bold" fontFamily="monospace">E2</text>
      <text x="180" y="150" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Darlington: β = β1·β2 • Vbe(tổng) ≈ 1.4V
      </text>
    </svg>
  ),

  cascode: (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="16" width="312" height="142" rx="10" fill="#091124" stroke="#a78bfa" strokeWidth="1.8" />
      <line x1="120" y1="28" x2="245" y2="28" stroke="#f43f5e" strokeWidth="2" />
      <text x="255" y="32" fill="#f43f5e" fontSize="9.5" fontFamily="monospace">+Vcc</text>
      {/* Top stage Q2 (B-C) */}
      <rect x="135" y="38" width="90" height="36" rx="6" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <text x="180" y="54" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q2 • Tầng B-C</text>
      <text x="180" y="67" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Triệt hiệu ứng Miller</text>
      {/* Coupling */}
      <line x1="180" y1="74" x2="180" y2="92" stroke="#38bdf8" strokeWidth="2.5" />
      {/* Bottom stage Q1 (E-C) */}
      <rect x="135" y="92" width="90" height="36" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <text x="180" y="108" fill="#7dd3fc" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q1 • Tầng E-C</text>
      <text x="180" y="121" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Khuyếch đại dòng</text>
      {/* Input / Output */}
      <line x1="56" y1="110" x2="135" y2="110" stroke="#38bdf8" strokeWidth="2" />
      <text x="42" y="114" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace">Vi</text>
      <line x1="225" y1="56" x2="296" y2="56" stroke="#10b981" strokeWidth="2" />
      <text x="312" y="60" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">Vo</text>
      <text x="180" y="148" fill="#ddd6fe" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Mạch Cascode cao tần • Giá trị: {sliderVal}
      </text>
    </svg>
  ),

  'diff-amp': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <line x1="70" y1="20" x2="290" y2="20" stroke="#f43f5e" strokeWidth="2" />
      <text x="298" y="24" fill="#f43f5e" fontSize="9.5" fontFamily="monospace">+Vcc</text>
      {/* Left branch Q1 */}
      <line x1="125" y1="20" x2="125" y2="34" stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="118" y="34" width="14" height="24" fill="#0f172a" stroke="#10b981" strokeWidth="1.6" />
      <line x1="125" y1="58" x2="125" y2="72" stroke="#94a3b8" strokeWidth="1.8" />
      <circle cx="125" cy="86" r="18" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth="2" />
      <text x="125" y="90" fill="#7dd3fc" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q1</text>
      <line x1="54" y1="86" x2="107" y2="86" stroke="#38bdf8" strokeWidth="2" />
      <text x="36" y="90" fill="#38bdf8" fontSize="10" fontFamily="monospace">Vi1</text>
      {/* Right branch Q2 */}
      <line x1="235" y1="20" x2="235" y2="34" stroke="#94a3b8" strokeWidth="1.8" />
      <rect x="228" y="34" width="14" height="24" fill="#0f172a" stroke="#10b981" strokeWidth="1.6" />
      <line x1="235" y1="58" x2="235" y2="72" stroke="#94a3b8" strokeWidth="1.8" />
      <circle cx="235" cy="86" r="18" fill="rgba(16,185,129,0.12)" stroke={glow} strokeWidth="2" />
      <text x="235" y="90" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q2</text>
      <line x1="253" y1="86" x2="306" y2="86" stroke="#10b981" strokeWidth="2" />
      <text x="322" y="90" fill="#10b981" fontSize="10" fontFamily="monospace">Vi2</text>
      {/* Common Emitter Tail */}
      <path d="M125 104 V118 H235 V104" fill="none" stroke="#f59e0b" strokeWidth="2" />
      <line x1="180" y1="118" x2="180" y2="128" stroke="#f59e0b" strokeWidth="2" />
      <rect x="150" y="128" width="60" height="20" rx="4" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.6" />
      <text x="180" y="142" fill="#fde68a" fontSize="9.5" fontFamily="monospace" textAnchor="middle">Nguồn dòng Iee</text>
      <text x="180" y="166" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Khuếch đại Vi Sai • ΔVi = {sliderVal} mV • Nén đồng pha CMRR
      </text>
    </svg>
  ),

  schmitt: (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#38bdf8" strokeWidth="1.8" />
      {/* Input Sine */}
      <text x="64" y="44" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace" textAnchor="middle">Sin vào ({sliderVal}V)</text>
      <path d="M36 88 Q50 56 64 88 T92 88" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
      <line x1="94" y1="88" x2="124" y2="88" stroke="#94a3b8" strokeWidth="2" />
      {/* Schmitt Trigger Symbol */}
      <polygon points="124,52 216,88 124,124" fill="#1e293b" stroke={glow} strokeWidth="2.2" />
      <path d="M142 98 H156 V78 H168 M150 98 V78 H164" fill="none" stroke="#fde68a" strokeWidth="2" />
      <line x1="216" y1="88" x2="246" y2="88" stroke="#10b981" strokeWidth="2" />
      {/* Output Square */}
      <text x="288" y="44" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace" textAnchor="middle">Xung vuông</text>
      <path d="M250 104 H266 V68 H292 V104 H314 V68 H326" fill="none" stroke="#10b981" strokeWidth="2.4" />
      <text x="180" y="145" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Schmitt Trigger • 2 ngưỡng trễ Vut / Vlt chống nhiễu
      </text>
    </svg>
  ),

  'astable-bjt': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#10b981" strokeWidth="1.8" />
      <line x1="60" y1="32" x2="300" y2="32" stroke="#f43f5e" strokeWidth="2" />
      <text x="312" y="36" fill="#f43f5e" fontSize="9" fontFamily="monospace">+Vcc</text>
      {/* Q1 & Q2 */}
      <rect x="74" y="64" width="64" height="52" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <text x="106" y="88" fill="#7dd3fc" fontSize="10.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q1 / T1</text>
      <text x="106" y="104" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Rb1={sliderVal}k</text>
      <rect x="222" y="64" width="64" height="52" rx="6" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <text x="254" y="88" fill="#6ee7b7" fontSize="10.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q2 / T2</text>
      <text x="254" y="104" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Rb2={sliderVal}k</text>
      {/* Cross-coupled capacitors */}
      <line x1="138" y1="78" x2="222" y2="102" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5 3" />
      <line x1="138" y1="102" x2="222" y2="78" stroke="#fbbf24" strokeWidth="2" strokeDasharray="5 3" />
      <text x="180" y="62" fill="#fde68a" fontSize="9.5" fontFamily="monospace" textAnchor="middle">C1 ⇄ C2 (Hồi tiếp chéo)</text>
      <text x="180" y="144" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Đa hài tự kích BJT / IC 555 • T ≈ 1.4·RB·C
      </text>
    </svg>
  ),

  'oscillator-lc': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#f59e0b" strokeWidth="1.8" />
      {/* LC Tank */}
      <rect x="44" y="46" width="114" height="68" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <text x="101" y="64" fill="#7dd3fc" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">KHUNG L-C / XTAL</text>
      <path d="M58 92 Q66 76 74 92 Q82 76 90 92 Q98 76 106 92" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
      <line x1="122" y1="78" x2="122" y2="104" stroke="#38bdf8" strokeWidth="3" />
      <line x1="132" y1="78" x2="132" y2="104" stroke="#38bdf8" strokeWidth="3" />
      {/* Feedback & Amplifier */}
      <line x1="158" y1="80" x2="196" y2="80" stroke="#10b981" strokeWidth="2.2" />
      <rect x="196" y="46" width="118" height="68" rx="8" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <text x="255" y="72" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">KHUẾCH ĐẠI (A)</text>
      <text x="255" y="92" fill="#fde68a" fontSize="10" fontFamily="monospace" textAnchor="middle">fo = {sliderVal} kHz</text>
      <path d="M255 114 V126 H101 V114" fill="none" stroke="#a78bfa" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="180" y="145" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Colpitts / Hartley / Thạch anh • fo = 1 / (2π√LC)
      </text>
    </svg>
  ),

  'phase-shift': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#a78bfa" strokeWidth="1.8" />
      <text x="180" y="38" fill="#ddd6fe" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
        MẠCH DAO ĐỘNG DỊCH PHA RC (3 × 60° = 180°)
      </text>
      {[0, 1, 2].map((i) => {
        const x = 44 + i * 64;
        return (
          <g key={i}>
            <line x1={x} y1="74" x2={x + 14} y2="74" stroke="#38bdf8" strokeWidth="2" />
            <line x1={x + 14} y1="62" x2={x + 14} y2="86" stroke="#38bdf8" strokeWidth="2.5" />
            <line x1={x + 22} y1="62" x2={x + 22} y2="86" stroke="#38bdf8" strokeWidth="2.5" />
            <line x1={x + 22} y1="74" x2={x + 64} y2="74" stroke="#38bdf8" strokeWidth="2" />
            <rect x={x + 34} y="82" width="12" height="28" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
            <line x1={x + 40} y1="74" x2={x + 40} y2="82" stroke="#94a3b8" strokeWidth="1.6" />
            <line x1={x + 40} y1="110" x2={x + 40} y2="122" stroke="#94a3b8" strokeWidth="1.6" />
            <text x={x + 40} y="133" fill="#fde68a" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
              R{i + 1}
            </text>
          </g>
        );
      })}
      <rect x="236" y="54" width="82" height="50" rx="6" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <text x="277" y="76" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">BJT E-C</text>
      <text x="277" y="92" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Đảo 180° • β≥29</text>
      <text x="180" y="149" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Tổng dịch pha 360° • Biến trở R3 = {sliderVal} kΩ
      </text>
    </svg>
  ),

  'reg-linear': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#10b981" strokeWidth="1.8" />
      <text x="58" y="64" fill="#f59e0b" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Vin</text>
      <line x1="74" y1="60" x2="122" y2="60" stroke="#f59e0b" strokeWidth="2.5" />
      {/* Pass Transistor */}
      <rect x="122" y="38" width="112" height="44" rx="6" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <text x="178" y="57" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">PASS BJT / 2N3055</text>
      <text x="178" y="72" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Tản nhiệt • 0.5A / 5A</text>
      <line x1="234" y1="60" x2="294" y2="60" stroke="#10b981" strokeWidth="2.5" />
      <text x="312" y="64" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Vo</text>
      {/* Zener + Potentiometer */}
      <line x1="178" y1="82" x2="178" y2="100" stroke="#38bdf8" strokeWidth="2" />
      <rect x="108" y="100" width="140" height="28" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="178" y="118" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Zener + Biến trở VR ({sliderVal}%)
      </text>
      <text x="180" y="146" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Ổn áp tuyến tính nối tiếp • Vo ≈ Vb - Vbe
      </text>
    </svg>
  ),

  'reg-feedback': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="20" y="18" width="320" height="138" rx="10" fill="#091124" stroke="#38bdf8" strokeWidth="1.8" />
      {/* Top path */}
      <rect x="34" y="36" width="76" height="36" rx="5" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.6" />
      <text x="72" y="58" fill="#fde68a" fontSize="9.5" fontFamily="monospace" textAnchor="middle">Vin (DC)</text>
      <line x1="110" y1="54" x2="132" y2="54" stroke="#94a3b8" strokeWidth="2" />
      <rect x="132" y="36" width="96" height="36" rx="5" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <text x="180" y="58" fill="#6ee7b7" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">ĐIỀU CHỈNH (Q1)</text>
      <line x1="228" y1="54" x2="250" y2="54" stroke="#10b981" strokeWidth="2" />
      <rect x="250" y="36" width="76" height="36" rx="5" fill="#1e293b" stroke="#10b981" strokeWidth="1.6" />
      <text x="288" y="58" fill="#a7f3d0" fontSize="9.5" fontFamily="monospace" textAnchor="middle">TẢI / Vo</text>
      {/* Feedback Loop */}
      <rect x="48" y="96" width="96" height="32" rx="5" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.6" />
      <text x="96" y="116" fill="#ddd6fe" fontSize="9" fontFamily="monospace" textAnchor="middle">Áp chuẩn (Zener)</text>
      <rect x="160" y="96" width="76" height="32" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="198" y="116" fill="#7dd3fc" fontSize="9" fontFamily="monospace" textAnchor="middle">So sánh (Q2)</text>
      <rect x="250" y="96" width="76" height="32" rx="5" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.6" />
      <text x="288" y="116" fill="#fde68a" fontSize="9" fontFamily="monospace" textAnchor="middle">Lấy mẫu ({sliderVal})</text>
      <line x1="288" y1="72" x2="288" y2="96" stroke="#fbbf24" strokeWidth="1.8" />
      <line x1="250" y1="112" x2="236" y2="112" stroke="#38bdf8" strokeWidth="1.8" />
      <line x1="144" y1="112" x2="160" y2="112" stroke="#a78bfa" strokeWidth="1.8" />
      <line x1="180" y1="96" x2="180" y2="72" stroke="#10b981" strokeWidth="2" />
      <text x="180" y="148" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Ổn áp có hồi tiếp âm • Giữ Vo ổn định khi tải biến thiên
      </text>
    </svg>
  ),

  'push-pull': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#10b981" strokeWidth="1.8" />
      {/* Input */}
      <text x="52" y="88" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Vi={sliderVal}V</text>
      <path d="M78 84 H116 M116 56 V112 M116 56 H140 M116 112 H140" fill="none" stroke="#38bdf8" strokeWidth="2" />
      {/* NPN Top */}
      <rect x="140" y="36" width="88" height="36" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="184" y="53" fill="#7dd3fc" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q1 (NPN)</text>
      <text x="184" y="65" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Bán kỳ dương (+)</text>
      {/* PNP Bottom */}
      <rect x="140" y="94" width="88" height="36" rx="6" fill="#1e293b" stroke={glow} strokeWidth="1.8" />
      <text x="184" y="111" fill="#6ee7b7" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Q2 (PNP)</text>
      <text x="184" y="123" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Bán kỳ âm (–)</text>
      {/* Output to Speaker */}
      <path d="M228 54 H252 V112 H228 M252 84 H278" fill="none" stroke="#10b981" strokeWidth="2.2" />
      <rect x="278" y="64" width="46" height="40" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.8" />
      <text x="301" y="88" fill="#fde68a" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">LOA RL</text>
      <text x="180" y="148" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Công suất Đẩy Kéo (OTL / OCL) • Hiệu suất cao chế độ AB
      </text>
    </svg>
  ),
};
