import type { CircuitType } from '@/data/types';
import type { SchematicRenderer } from './eeSchematics';

type IndustrialCircuitType = Extract<
  CircuitType,
  | 'power-scr'
  | 'power-triac'
  | 'power-dcdc-buck'
  | 'power-inverter-igbt'
  | 'digital-logic-gate'
  | 'digital-flipflop'
  | 'plc-star-delta'
  | 'plc-ladder'
>;

export const INDUSTRIAL_SCHEMATICS: Record<IndustrialCircuitType, SchematicRenderer> = {
  'power-scr': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#f59e0b" strokeWidth="1.8" />
      <text x="58" y="84" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">AC 220V</text>
      <line x1="86" y1="80" x2="136" y2="80" stroke="#38bdf8" strokeWidth="2.2" />
      {/* SCR Diode + Gate */}
      <polygon points="136,58 184,80 136,102" fill="#1e293b" stroke={glow} strokeWidth="2.2" />
      <line x1="184" y1="58" x2="184" y2="102" stroke={glow} strokeWidth="3" />
      <line x1="168" y1="92" x2="188" y2="120" stroke="#f59e0b" strokeWidth="2.2" />
      <text x="206" y="124" fill="#fde68a" fontSize="9.5" fontFamily="monospace">G (α={sliderVal}°)</text>
      <text x="160" y="48" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">SCR / THYRISTOR</text>
      {/* Load */}
      <line x1="184" y1="80" x2="240" y2="80" stroke="#10b981" strokeWidth="2.2" />
      <rect x="240" y="58" width="72" height="44" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1.8" />
      <text x="276" y="84" fill="#a7f3d0" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">TẢI DC</text>
      <text x="180" y="146" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Chỉnh lưu có điều khiển • Ud = 0.45·U2·(1 + cos α)
      </text>
    </svg>
  ),

  'power-triac': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#f59e0b" strokeWidth="1.8" />
      <rect x="40" y="54" width="66" height="46" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="73" y="81" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace" textAnchor="middle">DIAC 32V</text>
      <line x1="106" y1="77" x2="146" y2="77" stroke="#fbbf24" strokeWidth="2" />
      <rect x="146" y="46" width="84" height="62" rx="8" fill="#1e293b" stroke={glow} strokeWidth="2.2" />
      <text x="188" y="72" fill="#6ee7b7" fontSize="10.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">TRIAC</text>
      <text x="188" y="88" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">MT1 ⇄ MT2</text>
      <text x="188" y="101" fill="#fde68a" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Dimmer: {sliderVal}%</text>
      <line x1="230" y1="77" x2="256" y2="77" stroke="#10b981" strokeWidth="2.2" />
      <rect x="256" y="54" width="62" height="46" rx="6" fill="#1e293b" stroke="#f43f5e" strokeWidth="1.6" />
      <text x="287" y="81" fill="#fda4af" fontSize="9.5" fontFamily="monospace" textAnchor="middle">TẢI AC</text>
      <text x="180" y="144" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Điều áp xoay chiều 2 bán kỳ • Mạch Snubber R-C bảo vệ dv/dt
      </text>
    </svg>
  ),

  'power-dcdc-buck': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="22" y="18" width="316" height="138" rx="10" fill="#091124" stroke="#10b981" strokeWidth="1.8" />
      <text x="48" y="64" fill="#f59e0b" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Vin</text>
      <line x1="64" y1="60" x2="94" y2="60" stroke="#f59e0b" strokeWidth="2.2" />
      <rect x="94" y="42" width="66" height="36" rx="5" fill="#1e293b" stroke={glow} strokeWidth="2" />
      <text x="127" y="58" fill="#6ee7b7" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">MOSFET</text>
      <text x="127" y="71" fill="#fde68a" fontSize="8.5" fontFamily="monospace" textAnchor="middle">D = {sliderVal}%</text>
      {/* Inductor L */}
      <line x1="160" y1="60" x2="180" y2="60" stroke="#38bdf8" strokeWidth="2" />
      <path d="M180 60 Q188 44 196 60 Q204 44 212 60 Q220 44 228 60" fill="none" stroke="#38bdf8" strokeWidth="2.4" />
      <text x="204" y="42" fill="#7dd3fc" fontSize="9" fontFamily="monospace" textAnchor="middle">L</text>
      <line x1="228" y1="60" x2="274" y2="60" stroke="#10b981" strokeWidth="2.2" />
      {/* Freewheeling Diode + Output Cap */}
      <line x1="170" y1="60" x2="170" y2="114" stroke="#a78bfa" strokeWidth="2" strokeDasharray="4 2" />
      <text x="148" y="106" fill="#c4b5fd" fontSize="9" fontFamily="monospace">D0</text>
      <line x1="252" y1="60" x2="252" y2="82" stroke="#10b981" strokeWidth="2" />
      <line x1="242" y1="82" x2="262" y2="82" stroke="#10b981" strokeWidth="2.5" />
      <line x1="242" y1="90" x2="262" y2="90" stroke="#10b981" strokeWidth="2.5" />
      <line x1="252" y1="90" x2="252" y2="114" stroke="#10b981" strokeWidth="2" />
      <rect x="274" y="46" width="48" height="48" rx="5" fill="#1e293b" stroke="#10b981" strokeWidth="1.6" />
      <text x="298" y="74" fill="#a7f3d0" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">Vo</text>
      <line x1="64" y1="114" x2="298" y2="114" stroke="#64748b" strokeWidth="2" />
      <text x="180" y="144" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Buck DC-DC PWM • Vo = D·Vin • Hiệu suất 85–95%
      </text>
    </svg>
  ),

  'power-inverter-igbt': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="20" y="18" width="320" height="138" rx="10" fill="#091124" stroke="#a78bfa" strokeWidth="1.8" />
      <rect x="34" y="46" width="68" height="58" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.6" />
      <text x="68" y="70" fill="#7dd3fc" fontSize="9.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">DC BUS</text>
      <text x="68" y="86" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">310–540V</text>
      <line x1="102" y1="75" x2="124" y2="75" stroke="#38bdf8" strokeWidth="2" />
      <rect x="124" y="38" width="114" height="74" rx="8" fill="#1e293b" stroke={glow} strokeWidth="2.2" />
      <text x="181" y="64" fill="#6ee7b7" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">CẦU 6 IGBT</text>
      <text x="181" y="81" fill="#fde68a" fontSize="9" fontFamily="monospace" textAnchor="middle">SPWM • f = {sliderVal} Hz</text>
      <text x="181" y="96" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">V/f = const</text>
      <line x1="238" y1="75" x2="260" y2="75" stroke="#10b981" strokeWidth="2.2" />
      <circle cx="292" cy="75" r="28" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
      <text x="292" y="73" fill="#fde68a" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">M 3~</text>
      <text x="292" y="87" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">U-V-W</text>
      <text x="180" y="144" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Biến tần IGBT • n = 60f/p • Điều tốc động cơ 3 pha
      </text>
    </svg>
  ),

  'digital-logic-gate': (sliderVal, glow) => {
    const a = sliderVal >= 50 ? 1 : 0;
    const b = sliderVal % 2 === 0 ? 1 : 0;
    const y = a & b;
    return (
      <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
        <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#10b981" strokeWidth="1.8" />
        <text x="58" y="66" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">A = {a}</text>
        <text x="58" y="102" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">B = {b}</text>
        <line x1="98" y1="62" x2="142" y2="62" stroke={a ? '#10b981' : '#64748b'} strokeWidth="2.5" />
        <line x1="98" y1="98" x2="142" y2="98" stroke={b ? '#10b981' : '#64748b'} strokeWidth="2.5" />
        {/* Gate Body */}
        <path d="M142 46 H184 A34 34 0 0 1 184 114 H142 Z" fill="#1e293b" stroke={glow} strokeWidth="2.2" />
        <text x="176" y="84" fill="#f8fafc" fontSize="10.5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">LOGIC</text>
        <line x1="218" y1="80" x2="262" y2="80" stroke={y ? '#10b981' : '#f43f5e'} strokeWidth="2.5" />
        <rect x="262" y="62" width="54" height="36" rx="6" fill="#1e293b" stroke={y ? '#10b981' : '#f43f5e'} strokeWidth="2" />
        <text x="289" y="84" fill={y ? '#6ee7b7' : '#fda4af'} fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
          Y = {y}
        </text>
        <text x="180" y="144" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
          TTL 5V / CMOS • Cổng NAND/NOR là cổng vạn năng • VAL: {sliderVal}
        </text>
      </svg>
    );
  },

  'digital-flipflop': (sliderVal, glow) => (
    <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
      <rect x="24" y="18" width="312" height="138" rx="10" fill="#091124" stroke="#38bdf8" strokeWidth="1.8" />
      <rect x="122" y="38" width="116" height="86" rx="8" fill="#1e293b" stroke={glow} strokeWidth="2.2" />
      <text x="180" y="62" fill="#6ee7b7" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">FLIP-FLOP JK/D</text>
      <text x="180" y="82" fill="#fde68a" fontSize="9.5" fontFamily="monospace" textAnchor="middle">CLK = {sliderVal} Hz</text>
      <text x="180" y="102" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">f(out) = f(clk) / 2ⁿ</text>
      {/* Inputs */}
      <line x1="66" y1="58" x2="122" y2="58" stroke="#38bdf8" strokeWidth="2" />
      <text x="48" y="62" fill="#7dd3fc" fontSize="10" fontFamily="monospace">J / D</text>
      <line x1="66" y1="82" x2="122" y2="82" stroke="#f59e0b" strokeWidth="2" />
      <polygon points="122,76 132,82 122,88" fill="#f59e0b" />
      <text x="48" y="86" fill="#fde68a" fontSize="10" fontFamily="monospace">CLK</text>
      <line x1="66" y1="106" x2="122" y2="106" stroke="#38bdf8" strokeWidth="2" />
      <text x="52" y="110" fill="#7dd3fc" fontSize="10" fontFamily="monospace">K</text>
      {/* Outputs */}
      <line x1="238" y1="62" x2="296" y2="62" stroke="#10b981" strokeWidth="2.2" />
      <text x="310" y="66" fill="#6ee7b7" fontSize="11" fontWeight="bold" fontFamily="monospace">Q</text>
      <line x1="238" y1="102" x2="296" y2="102" stroke="#f43f5e" strokeWidth="2" />
      <text x="310" y="106" fill="#fda4af" fontSize="11" fontWeight="bold" fontFamily="monospace">Q̄</text>
      <text x="180" y="146" fill="#94a3b8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
        Chốt trạng thái theo sườn xung • Bộ đếm MOD-N &amp; Thanh ghi dịch
      </text>
    </svg>
  ),

  'plc-star-delta': (sliderVal, glow) => {
    const isDelta = sliderVal >= 5;
    return (
      <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
        <rect x="20" y="18" width="320" height="138" rx="10" fill="#091124" stroke="#8b5cf6" strokeWidth="1.8" />
        <text x="180" y="36" fill="#ddd6fe" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
          KHỞI ĐỘNG SAO (Y) → TAM GIÁC (Δ) • t = {sliderVal}s
        </text>
        <rect x="34" y="50" width="84" height="52" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
        <text x="76" y="72" fill="#7dd3fc" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">KM Chính</text>
        <text x="76" y="88" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace" textAnchor="middle">ON (Đóng)</text>

        <rect x="138" y="50" width="84" height="52" rx="6" fill="#1e293b" stroke={!isDelta ? glow : '#475569'} strokeWidth={!isDelta ? '2.4' : '1.4'} />
        <text x="180" y="72" fill={!isDelta ? '#6ee7b7' : '#94a3b8'} fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">K-SAO (Y)</text>
        <text x="180" y="88" fill="#fde68a" fontSize="8.5" fontFamily="monospace" textAnchor="middle">{!isDelta ? 'ĐANG CHẠY' : 'NGẮT KHÓA'}</text>

        <rect x="242" y="50" width="84" height="52" rx="6" fill="#1e293b" stroke={isDelta ? '#10b981' : '#475569'} strokeWidth={isDelta ? '2.4' : '1.4'} />
        <text x="284" y="72" fill={isDelta ? '#6ee7b7' : '#94a3b8'} fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">K-TAM GIÁC</text>
        <text x="284" y="88" fill="#a7f3d0" fontSize="8.5" fontFamily="monospace" textAnchor="middle">{isDelta ? 'ĐANG CHẠY' : 'CHỜ TIMER'}</text>

        <text x="180" y="126" fill="#fde68a" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
          Giảm dòng mở máy 3 lần (I_Y = I_Δ / 3) • Bắt buộc khóa chéo NC
        </text>
        <text x="180" y="144" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
          Bảo vệ quá tải: Rơ-le nhiệt (OL) mắc nối tiếp mạch điều khiển
        </text>
      </svg>
    );
  },

  'plc-ladder': (sliderVal, glow) => {
    const active = sliderVal >= 50;
    return (
      <svg className="h-auto w-full max-w-[360px]" viewBox="0 0 360 175">
        <rect x="20" y="18" width="320" height="138" rx="10" fill="#091124" stroke="#8b5cf6" strokeWidth="1.8" />
        {/* Left & Right Power Rails */}
        <line x1="46" y1="36" x2="46" y2="124" stroke="#38bdf8" strokeWidth="3" />
        <line x1="314" y1="36" x2="314" y2="124" stroke="#38bdf8" strokeWidth="3" />
        {/* Rung 1: Start X0 - Stop /X1 - Coil Y0 */}
        <line x1="46" y1="62" x2="90" y2="62" stroke={active ? '#10b981' : '#94a3b8'} strokeWidth="2.2" />
        <text x="106" y="66" fill="#7dd3fc" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">| |</text>
        <text x="106" y="48" fill="#cbd5e1" fontSize="9" fontFamily="monospace" textAnchor="middle">X0 (START)</text>
        <line x1="122" y1="62" x2="174" y2="62" stroke={active ? '#10b981' : '#94a3b8'} strokeWidth="2.2" />
        <text x="190" y="66" fill="#fca5a5" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">|/|</text>
        <text x="190" y="48" fill="#cbd5e1" fontSize="9" fontFamily="monospace" textAnchor="middle">X1 (STOP)</text>
        <line x1="206" y1="62" x2="254" y2="62" stroke={active ? '#10b981' : '#94a3b8'} strokeWidth="2.2" />
        <text x="272" y="66" fill={active ? glow : '#94a3b8'} fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">(Y0)</text>
        <line x1="290" y1="62" x2="314" y2="62" stroke={active ? '#10b981' : '#94a3b8'} strokeWidth="2.2" />
        {/* Latch branch Y0 */}
        <path d="M74 62 V100 H90 M122 100 H144 V62" fill="none" stroke={active ? '#10b981' : '#64748b'} strokeWidth="2" />
        <text x="106" y="104" fill="#6ee7b7" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">| |</text>
        <text x="106" y="118" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">Y0 (Tự giữ)</text>
        <text x="180" y="144" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
          PLC Ladder (LD/ANI/OR/OUT) • Scan: {sliderVal} ms • Y0={active ? 'ON' : 'OFF'}
        </text>
      </svg>
    );
  },
};
