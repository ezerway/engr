import React from 'react';
import type { CircuitType } from '@/data/types';
import type { SchematicRenderer } from './eeSchematics';

type LaptopCircuitType = Extract<
  CircuitType,
  | 'laptop-arch'
  | 'laptop-bga-chipset'
  | 'laptop-power-seq'
  | 'laptop-lcd-inverter'
  | 'laptop-battery-adapter'
>;

export const LAPTOP_SCHEMATICS: Record<LaptopCircuitType, SchematicRenderer> = {
  'laptop-arch': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#8b5cf6" strokeWidth="2" />
      <text x="180" y="36" fill="#c4b5fd" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
        INTEL CENTRINO • KIẾN TRÚC LAPTOP
      </text>
      <rect x="38" y="48" width="84" height="46" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="80" y="69" fill="#7dd3fc" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CPU MOBILE</text>
      <text x="80" y="84" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">Heat Pipe</text>
      <line x1="122" y1="71" x2="138" y2="71" stroke="#a78bfa" strokeWidth="2" />
      <rect x="138" y="48" width="84" height="46" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1.8" />
      <text x="180" y="69" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CHIPSET</text>
      <text x="180" y="84" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">GM45 / 855+</text>
      <line x1="222" y1="71" x2="238" y2="71" stroke="#a78bfa" strokeWidth="2" />
      <rect x="238" y="48" width="84" height="46" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.8" />
      <text x="280" y="69" fill="#fde68a" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">PRO WIFI</text>
      <text x="280" y="84" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">Mini PCI-e</text>
      <rect x="38" y="106" width="136" height="24" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
      <text x="106" y="122" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace" textAnchor="middle">SO-DIMM • HDD 2.5&quot;</text>
      <rect x="186" y="106" width="136" height="24" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
      <text x="254" y="122" fill="#c4b5fd" fontSize="9.5" fontFamily="monospace" textAnchor="middle">DC &lt; 24V • VAL: {sliderVal}</text>
      <text x="180" y="148" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Bước 1 tháo máy: Tắt nguồn • Rút Adapter • Tháo Pin
      </text>
    </svg>
  ),

  'laptop-bga-chipset': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
      <rect x="115" y="28" width="130" height="20" rx="4" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1.5" />
      <text x="180" y="42" fill="#fecdd3" fontSize="10" fontFamily="monospace" textAnchor="middle">
        KHÒ TRÊN PID: {sliderVal}°C
      </text>
      <rect x="128" y="58" width="104" height="44" rx="5" fill="#065f46" stroke="#10b981" strokeWidth="2" />
      <rect x="154" y="67" width="52" height="26" rx="3" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="180" y="84" fill="#f8fafc" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">BGA DIE</text>
      {[138, 152, 166, 180, 194, 208, 222].map((cx) => (
        <circle key={cx} cx={cx} cy="107" r="3" fill="#fbbf24" />
      ))}
      <rect x="52" y="112" width="256" height="12" rx="3" fill="#14532d" stroke="#22c55e" strokeWidth="1.2" />
      <rect x="82" y="128" width="196" height="14" rx="4" fill="#7c2d12" stroke="#f97316" strokeWidth="1.2" />
      <text x="180" y="139" fill="#fed7aa" fontSize="9" fontFamily="monospace" textAnchor="middle">
        PREHEATER + VÙNG DƯỚI (GIỮ 30s / NẤC)
      </text>
      <text x="180" y="152" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Bi chì 0.67mm • Khe hở vỉ 0.3–0.5mm
      </text>
    </svg>
  ),

  'laptop-power-seq': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="20" y="18" width="320" height="138" rx="10" fill="#091124" stroke="#8b5cf6" strokeWidth="2" />
      <text x="180" y="36" fill="#c4b5fd" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
        CHUỖI 5 NHÓM NGUỒN MAINBOARD LAPTOP
      </text>
      {[
        { x: 30, label: '1.IN', sub: '19V/12V', c: '#f59e0b' },
        { x: 92, label: '2.CHỜ', sub: '3.3V', c: '#38bdf8' },
        { x: 154, label: '3.ALW', sub: '5V/3.3V', c: '#10b981' },
        { x: 216, label: '4.THỨ', sub: 'RAM/VGA', c: '#a78bfa' },
        { x: 278, label: '5.CPU', sub: 'VCORE', c: '#f43f5e' },
      ].map((node, idx) => (
        <g key={node.label}>
          <rect
            x={node.x}
            y="52"
            width="52"
            height="48"
            rx="6"
            fill="#1e293b"
            stroke={node.c}
            strokeWidth={Math.round(sliderVal) === idx + 1 ? '2.5' : '1.4'}
          />
          <text x={node.x + 26} y="72" fill={node.c} fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            {node.label}
          </text>
          <text x={node.x + 26} y="88" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
            {node.sub}
          </text>
          {idx < 4 && (
            <line x1={node.x + 52} y1="76" x2={node.x + 62} y2="76" stroke="#64748b" strokeWidth="1.8" />
          )}
        </g>
      ))}
      <text x="180" y="122" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle">
        Cấp trước không pin: 0.02–0.04A • U16 Thermal → SHDN
      </text>
      <text x="180" y="142" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        KBC WPC775 (32KHz) • LAN (25MHz) • Clock (14.3MHz)
      </text>
    </svg>
  ),

  'laptop-lcd-inverter': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      <rect x="38" y="42" width="84" height="72" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="80" y="64" fill="#7dd3fc" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">MAINBOARD</text>
      <text x="80" y="82" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">Vcc 12–15V</text>
      <text x="80" y="96" fill="#6ee7b7" fontSize="9" fontFamily="monospace" textAnchor="middle">On/Off 3.3V</text>
      <line x1="122" y1="78" x2="144" y2="78" stroke="#10b981" strokeWidth="2.5" />
      <rect x="144" y="42" width="84" height="72" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
      <text x="186" y="66" fill="#fde68a" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">INVERTER</text>
      <text x="186" y="84" fill="#fca5a5" fontSize="9.5" fontFamily="monospace" textAnchor="middle">600–1000V</text>
      <text x="186" y="99" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">C5707/AOP</text>
      <line x1="228" y1="78" x2="250" y2="78" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="5 3" />
      <rect x="250" y="42" width="72" height="72" rx="6" fill="#1e293b" stroke="#c4b5fd" strokeWidth="1.8" />
      <text x="286" y="72" fill="#e9d5ff" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CCFL</text>
      <text x="286" y="88" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">LCD Panel</text>
      <text x="180" y="138" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Trắng màn: Cáp LVDS • Hình mờ tối: Inverter / CCFL ({sliderVal})
      </text>
    </svg>
  ),

  'laptop-battery-adapter': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#10b981" strokeWidth="2" />
      <rect x="38" y="38" width="124" height="78" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.8" />
      <text x="100" y="58" fill="#fde68a" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">ADAPTER SWITCHING</text>
      <text x="100" y="76" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">90–264VAC → {sliderVal}V</text>
      <text x="100" y="92" fill="#6ee7b7" fontSize="9" fontFamily="monospace" textAnchor="middle">Áp ±5% • I ≥ Zin</text>
      <text x="100" y="106" fill="#7dd3fc" fontSize="8.5" fontFamily="monospace" textAnchor="middle">(+) Trong / (–) Ngoài</text>
      <rect x="182" y="38" width="140" height="78" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1.8" />
      <text x="252" y="58" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CELL PIN &amp; EPROM</text>
      <text x="252" y="76" fill="#fca5a5" fontSize="8.8" fontFamily="monospace" textAnchor="middle">Tháo: VH,VM,VL → +B,GND</text>
      <text x="252" y="92" fill="#a7f3d0" fontSize="8.8" fontFamily="monospace" textAnchor="middle">Hàn: GND → +B → VL,VM,VH</text>
      <text x="252" y="106" fill="#c4b5fd" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Reset 24C01A (Workshop)</text>
      <text x="180" y="140" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Phím đứt mạch: Keo dẫn điện • TouchPad 5V (Synaptics)
      </text>
    </svg>
  ),
};
