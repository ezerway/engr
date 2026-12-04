import React from 'react';
import type { CircuitType } from '@/data/types';
import type { SchematicRenderer } from './eeSchematics';

type PcCircuitType = Extract<
  CircuitType,
  | 'pc-maintenance'
  | 'pc-diagnostic'
  | 'pc-bios'
  | 'pc-cpu-chipset'
  | 'pc-mainboard-post'
  | 'pc-ram-beep'
  | 'pc-ram-slot'
  | 'pc-storage-hdd'
>;

export const PC_SCHEMATICS: Record<PcCircuitType, SchematicRenderer> = {
  'pc-maintenance': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="25" y="20" width="310" height="135" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
      <rect x="42" y="36" width="76" height="50" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
      <text x="80" y="58" fill="#7dd3fc" fontSize="10" fontFamily="monospace" textAnchor="middle">PSU ATX</text>
      <text x="80" y="74" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">12V/5V/3.3V</text>
      <rect x="138" y="36" width="90" height="72" rx="6" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <circle cx="183" cy="68" r="18" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="5 3" />
      <text x="183" y="72" fill="#f8fafc" fontSize="9" fontFamily="monospace" textAnchor="middle">CPU FAN</text>
      <text x="183" y="100" fill="#fbbf24" fontSize="9" fontFamily="monospace" textAnchor="middle">{sliderVal}</text>
      <rect x="246" y="36" width="72" height="72" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="1.8" />
      <text x="282" y="64" fill="#c4b5fd" fontSize="10" fontFamily="monospace" textAnchor="middle">MAINBOARD</text>
      <text x="282" y="80" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">ESD SAFE</text>
      <text x="180" y="140" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle">
        Bảo dưỡng PC • Ngắt nguồn &amp; Chống tĩnh điện
      </text>
    </svg>
  ),

  'pc-bios': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="28" y="20" width="304" height="135" rx="10" fill="#0b1530" stroke="#38bdf8" strokeWidth="2" />
      <rect x="52" y="42" width="110" height="76" rx="6" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
      <text x="107" y="68" fill="#fde68a" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">ROM BIOS</text>
      <text x="107" y="86" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">FLASH 8-PIN</text>
      <text x="107" y="102" fill="#38bdf8" fontSize="9" fontFamily="monospace" textAnchor="middle">VAL: {sliderVal}</text>
      <circle cx="252" cy="80" r="32" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
      <text x="252" y="77" fill="#f8fafc" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CR2032</text>
      <text x="252" y="92" fill="#6ee7b7" fontSize="9" fontFamily="monospace" textAnchor="middle">3V CMOS</text>
      <line x1="162" y1="80" x2="220" y2="80" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
      <text x="180" y="142" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
        DEL / F2 / F10 Setup • POST &amp; Nạp file .bin
      </text>
    </svg>
  ),

  'pc-cpu-chipset': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="135" y="14" width="90" height="32" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
      <text x="180" y="34" fill="#fde68a" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CPU (FSB)</text>
      <line x1="180" y1="46" x2="180" y2="62" stroke="#38bdf8" strokeWidth="2.5" />
      <rect x="122" y="62" width="116" height="34" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <text x="180" y="83" fill="#7dd3fc" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">NORTH BRIDGE</text>
      <line x1="88" y1="79" x2="122" y2="79" stroke="#10b981" strokeWidth="2" />
      <rect x="28" y="64" width="60" height="30" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
      <text x="58" y="83" fill="#6ee7b7" fontSize="9" fontFamily="monospace" textAnchor="middle">VGA/AGP</text>
      <line x1="238" y1="79" x2="272" y2="79" stroke="#10b981" strokeWidth="2" />
      <rect x="272" y="64" width="60" height="30" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
      <text x="302" y="83" fill="#6ee7b7" fontSize="9" fontFamily="monospace" textAnchor="middle">RAM</text>
      <line x1="180" y1="96" x2="180" y2="112" stroke="#a78bfa" strokeWidth="2.5" />
      <rect x="115" y="112" width="130" height="34" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="2" />
      <text x="180" y="133" fill="#ddd6fe" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">SOUTH BRIDGE + SIO</text>
      <text x="180" y="164" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
        Mạch kích nguồn P.ON / 32.768KHz • VAL: {sliderVal}
      </text>
    </svg>
  ),

  'pc-mainboard-post': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="20" width="312" height="135" rx="10" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
      <rect x="44" y="38" width="108" height="54" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
      <text x="98" y="62" fill="#fde68a" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">VRM / VCORE</text>
      <text x="98" y="79" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">12V 4-PIN</text>
      <rect x="172" y="38" width="144" height="54" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      <text x="244" y="54" fill="#7dd3fc" fontSize="9" fontFamily="monospace" textAnchor="middle">CARD TEST MAIN (PCI)</text>
      <circle cx="202" cy="74" r="7" fill="#10b981" />
      <text x="202" y="88" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="middle">CLK</text>
      <circle cx="244" cy="74" r="7" fill={sliderVal > 50 ? '#f43f5e' : '#10b981'} />
      <text x="244" y="88" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="middle">RST</text>
      <circle cx="286" cy="74" r="7" fill="#fbbf24" />
      <text x="286" y="88" fill="#a7f3d0" fontSize="8" fontFamily="monospace" textAnchor="middle">3.3V</text>
      <text x="180" y="138" fill="#d1fae5" fontSize="10" fontFamily="monospace" textAnchor="middle">
        Kiểm tra đèn CLK (14.3MHz) → Đèn RST → Chipset ({sliderVal})
      </text>
    </svg>
  ),

  'pc-ram-beep': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="30" y="42" width="300" height="58" rx="6" fill="#065f46" stroke="#10b981" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={48 + i * 46} y="54" width="30" height="26" rx="2" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
      ))}
      <line x1="40" y1="100" x2="170" y2="100" stroke="#fbbf24" strokeWidth="5" />
      <line x1="190" y1="100" x2="320" y2="100" stroke="#fbbf24" strokeWidth="5" />
      <text x="180" y="30" fill="#7dd3fc" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
        DDR RAM MODULE • BUS {sliderVal}% CPU
      </text>
      <text x="180" y="134" fill="#fde68a" fontSize="10" fontFamily="monospace" textAnchor="middle">
        3 Bíp Dài: Lỗi RAM • 1 Dài 3 Ngắn: Lỗi Card Video
      </text>
    </svg>
  ),

  'pc-ram-slot': (sliderVal) => {
    const isHighCpu = sliderVal >= 80;
    return (
      <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
        <rect x="22" y="18" width="316" height="138" rx="10" fill="#091124" stroke="#38bdf8" strokeWidth="1.8" />
        {/* SO-DIMM Card */}
        <rect x="44" y="34" width="204" height="56" rx="6" fill="#065f46" stroke="#10b981" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={58 + i * 46} y="44" width="32" height="26" rx="3" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
        ))}
        <line x1="52" y1="90" x2="132" y2="90" stroke="#fbbf24" strokeWidth="4.5" />
        <line x1="146" y1="90" x2="240" y2="90" stroke="#fbbf24" strokeWidth="4.5" />
        <text x="146" y="106" fill="#a7f3d0" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
          SO-DIMM Laptop (200/204-pin) • Khớp rãnh khóa
        </text>
        {/* CPU Load Gauge */}
        <rect x="262" y="34" width="60" height="70" rx="6" fill="#1e293b" stroke={isHighCpu ? '#f43f5e' : '#10b981'} strokeWidth="1.8" />
        <text x="292" y="50" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">CPU LOAD</text>
        <text x="292" y="75" fill={isHighCpu ? '#fda4af' : '#6ee7b7'} fontSize="13" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
          {sliderVal}%
        </text>
        <text x="292" y="94" fill={isHighCpu ? '#f43f5e' : '#38bdf8'} fontSize="8" fontFamily="monospace" textAnchor="middle">
          {isHighCpu ? 'NGHẼN CPU' : 'ỔN ĐỊNH'}
        </text>
        <text x="180" y="142" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
          System Monitor • Nâng cấp đồng bộ Bus &amp; Chuẩn DDR
        </text>
      </svg>
    );
  },

  'pc-storage-hdd': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="28" y="20" width="304" height="135" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="115" cy="85" r="46" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="115" cy="85" r="32" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6 3" />
      <circle cx="115" cy="85" r="14" fill="#060b16" stroke="#94a3b8" strokeWidth="2" />
      <line x1="152" y1="115" x2="122" y2="90" stroke="#fbbf24" strokeWidth="3" />
      <text x="242" y="58" fill="#7dd3fc" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">HDD / OPTICAL</text>
      <text x="242" y="78" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle">Track/Cyl: 0..N</text>
      <text x="242" y="96" fill="#fde68a" fontSize="10" fontFamily="monospace" textAnchor="middle">Sector: 1..M</text>
      <text x="242" y="114" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">VAL: {sliderVal}</text>
      <text x="180" y="145" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
        SATA 1/2/3 (150/300/600 MB/s) • CD 1X = 150 KB/s
      </text>
    </svg>
  ),

  'pc-diagnostic': (sliderVal) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="26" y="20" width="308" height="135" rx="10" fill="#091124" stroke="#8b5cf6" strokeWidth="2" />
      <rect x="44" y="36" width="272" height="22" rx="4" fill="#1e293b" />
      <text x="180" y="51" fill="#c4b5fd" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
        HIREN&apos;S BOOT • SYSTEM DIAGNOSTICS
      </text>
      <rect x="48" y="72" width="122" height="36" rx="5" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
      <text x="109" y="94" fill="#6ee7b7" fontSize="10" fontFamily="monospace" textAnchor="middle">GOLD MEMORY</text>
      <rect x="190" y="72" width="122" height="36" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="251" y="94" fill="#7dd3fc" fontSize="10" fontFamily="monospace" textAnchor="middle">HDD REGEN</text>
      <rect x="48" y="122" width="264" height="10" rx="5" fill="#1e293b" />
      <rect x="48" y="122" width={Math.max(20, Math.min(264, (sliderVal / 100) * 264))} height="10" rx="5" fill="#10b981" />
      <text x="180" y="148" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
        POST • PWROK • Partition Magic • Norton Ghost
      </text>
    </svg>
  ),
};
