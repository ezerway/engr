import React from 'react';

interface CircuitSchematicProps {
  type: string;
  sliderVal: number;
}

export function CircuitSchematic({ type, sliderVal }: CircuitSchematicProps) {
  const glow = sliderVal > 60 ? '#10b981' : '#38bdf8';

  const renderSvg = () => {
    switch (type) {
      case 'pcb-material':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'semiconductor-pn':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'passive-rc':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'bjt-bias':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'mosfet-d':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'ic-pinout':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'pc-maintenance':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'pc-bios':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'pc-cpu-chipset':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'pc-mainboard-post':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'pc-ram-beep':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'pc-storage-hdd':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'pc-diagnostic':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'laptop-arch':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'laptop-bga-chipset':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'laptop-power-seq':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'laptop-lcd-inverter':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      case 'laptop-battery-adapter':
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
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
        );
      default:
        return (
          <svg className="w-full max-w-[360px] h-auto" viewBox="0 0 360 175">
            <rect x="25" y="25" width="310" height="125" rx="10" fill="#0f172a" stroke={glow} strokeWidth="2" />
            <rect x="48" y="62" width="76" height="46" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <text x="86" y="89" fill="#f8fafc" fontSize="11" fontFamily="monospace" textAnchor="middle">NGÕ VÀO</text>
            <line x1="124" y1="85" x2="148" y2="85" stroke="#10b981" strokeWidth="2.5" />
            <rect x="148" y="55" width="84" height="60" rx="8" fill="#1e293b" stroke="#10b981" strokeWidth="2" />
            <text x="190" y="83" fill="#6ee7b7" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              {type.toUpperCase()}
            </text>
            <text x="190" y="100" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
              VAL: {sliderVal}
            </text>
            <line x1="232" y1="85" x2="254" y2="85" stroke="#f59e0b" strokeWidth="2.5" />
            <rect x="254" y="62" width="64" height="46" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
            <text x="286" y="89" fill="#fde68a" fontSize="11" fontFamily="monospace" textAnchor="middle">TẢI / Vo</text>
            <text x="180" y="138" fill="#94a3b8" fontSize="10" fontFamily="monospace" textAnchor="middle">
              Mô hình mạch thực hành chuẩn giáo trình Điện tử cơ bản
            </text>
          </svg>
        );
    }
  };

  return (
    <div className="flex min-h-[195px] items-center justify-center rounded-xl border border-border bg-[#060b16] p-3">
      {renderSvg()}
    </div>
  );
}
