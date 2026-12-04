import type {
  DiagnosticRefItem,
  InsulationMaterial,
  PowerRailItem,
  QuickSpecItem,
} from './types';

export const INSULATION_MATERIALS: InsulationMaterial[] = [
  { name: 'Mi ca', strength: '50–100', temp: '600', eps: '6–8', loss: '0,0004', app: 'Tụ điện, cách điện thiết bị nung nóng (bàn là)' },
  { name: 'Sứ', strength: '20–28', temp: '1500–1700', eps: '6–7', loss: '0,03', app: 'Giá đỡ cách điện, tụ điện, đế đèn, cốt cuộn dây' },
  { name: 'Gốm', strength: 'Thấp (áp thấp)', temp: 'Không chịu nhiệt lớn', eps: '1700–4500', loss: '0,02–0,03', app: 'Tụ điện kích thước nhỏ nhưng điện dung lớn' },
  { name: 'Bakêlit', strength: '10–40', temp: '—', eps: '4–4,6', loss: '0,05–0,12', app: 'Tấm cách điện, vỏ thiết bị điện' },
  { name: 'Êbônit', strength: '20–30', temp: '50–60', eps: '2,7–3', loss: '0,01–0,015', app: 'Chi tiết cách điện cơ khí' },
  { name: 'Giấy làm tụ điện', strength: '20', temp: '100', eps: '3,5', loss: '0,01', app: 'Dùng trong tụ giấy' },
  { name: 'Cao su', strength: '20', temp: '55', eps: '3', loss: '0,15', app: 'Vỏ bọc dây dẫn, tấm cách điện' },
  { name: 'Lụa cách điện', strength: '8–60', temp: '105', eps: '3,8–4,5', loss: '0,04–0,08', app: 'Dùng trong biến áp' },
  { name: 'Paraphin', strength: '20–30', temp: '49–55', eps: '—', loss: '1,9–2,2', app: 'Chất tẩm sấy biến áp, động cơ điện chống ẩm' },
  { name: 'Nhựa thông', strength: '10–15', temp: '60–70', eps: '3,5', loss: '0,01', app: 'Làm sạch mối hàn; trộn paraphin tẩm sấy chống ẩm' },
  { name: 'Êpoxi', strength: '18–20', temp: '1460', eps: '3,7–3,9', loss: '0,013', app: 'Hàn gắn các bộ kiện điện - điện tử' },
];

export const DIAGNOSTIC_REF_TABLE: DiagnosticRefItem[] = [
  {
    symptom: '3 tiếng bíp dài, không lên hình',
    cause: 'Lỗi RAM / tiếp xúc khe RAM',
    action: 'Vệ sinh chân đồng RAM, thử khe khác hoặc thay thanh RAM',
    source: 'MĐ 16',
  },
  {
    symptom: '1 tiếng bíp dài + 3 tiếng bíp ngắn',
    cause: 'Lỗi Card Video / VGA',
    action: 'Vệ sinh khe PCI-e, kiểm tra nguồn & chip VGA',
    source: 'MĐ 16',
  },
  {
    symptom: 'Không kích nguồn PC (dây xanh P.ON luôn 5V)',
    cause: '~70% lỗi IC-SIO hoặc hỏng thạch anh 32,768 kHz',
    action: 'Kiểm tra nguồn cấp trước 5VSB, thạch anh 32,768 kHz & IC-SIO',
    source: 'MĐ 16',
  },
  {
    symptom: 'Laptop rất nóng, tắt sau 2–3h, mở lại tắt nhanh hơn',
    cause: '99% lỗi Chipset hoặc quá nhiệt kích U16 (SHDN)',
    action: 'Vệ sinh tản nhiệt/keo, kiểm tra U16 và đóng/thay Chipset BGA',
    source: 'MĐ 27',
  },
  {
    symptom: 'Màn LCD tối mờ (nhìn nghiêng thấy hình), VGA ngoài đẹp',
    cause: 'Hỏng mạch cao áp Inverter hoặc bóng đèn nền CCFL',
    action: 'Đo Vcc (12–15V), GND, On/Off (3.3V) tại Inverter; kiểm tra bóng CCFL',
    source: 'MĐ 27',
  },
  {
    symptom: 'Màn hình Laptop sáng trắng xóa toàn bộ',
    cause: 'Lỏng hoặc đứt cáp tín hiệu LVDS',
    action: 'Cắm lại hoặc thay cáp LVDS; kiểm tra nguồn cấp tấm nền LCD',
    source: 'MĐ 27',
  },
  {
    symptom: 'Đèn nguồn/HDD/CapsLock sáng, LCD tối, VGA ngoài có hình',
    cause: '60–70% lỗi Chipset VGA (nếu không thấy hình mờ trên LCD)',
    action: 'Cô lập bằng màn hình ngoài (Fn+LCD), kiểm tra đường tín hiệu & chip VGA',
    source: 'MĐ 27',
  },
  {
    symptom: 'Kêu bíp liên tục khi bật máy, vào Windows rất chậm',
    cause: 'Kẹt hoặc chập phím trên bàn phím Laptop',
    action: 'Tháo cáp phím kiểm tra; nối mạch phim đứt bằng keo dẫn điện',
    source: 'MĐ 27',
  },
];

export const LAPTOP_POWER_SEQUENCE: PowerRailItem[] = [
  {
    step: '1',
    name: 'Nguồn đầu vào (Input)',
    voltage: '12V (Pin) / 16–20V (Adapter)',
    note: 'Kiểm tra giắc DC-IN, MOSFET đầu vào & mạch chuyển nguồn Adapter/Pin',
  },
  {
    step: '2',
    name: 'Nguồn chờ (Standby)',
    voltage: '3.3V',
    note: 'IBM/Lenovo dùng TB62501; các hãng khác là All_Always_ON cấp cho KBC',
  },
  {
    step: '3',
    name: 'Nguồn cấp trước (Always-On)',
    voltage: '5V & 3.3V',
    note: 'Có trước khi bấm Power; dòng không pin chuẩn 0.02–0.04A; chân giữa pin 2–3V',
  },
  {
    step: '4',
    name: 'Nguồn thứ cấp (Secondary)',
    voltage: '1.8V / 1.5V / 1.05V / 0.9V',
    note: 'Có sau khi kích nguồn: Chipset, RAM DDR2 (1.8V/0.9V), VGA, Clock 14.3MHz, LAN 25MHz',
  },
  {
    step: '5',
    name: 'Nguồn CPU (VCORE)',
    voltage: '0.8V – 1.35V',
    note: 'Xuất hiện SAU CÙNG khi tất cả nhóm nguồn trước đã ổn định (PWROK)',
  },
];

export const QUICK_SPECS_TABLE: QuickSpecItem[] = [
  { category: 'Phím BIOS', label: 'Phổ thông / Dell / HP / IBM', value: 'DEL  •  F2  •  F10  •  F1' },
  { category: 'ROM BIOS', label: 'File .bin ↔ Chip (1M–8M)', value: '128 / 256 / 384 / 512 / 1024 KB' },
  { category: 'SO-DIMM', label: 'Số chân SDRAM / DDR1-2 / DDR3', value: '144-pin  •  200-pin  •  204-pin' },
  { category: 'Bus RAM', label: 'Quy đổi băng thông', value: 'Bus = Băng thông ÷ 8 (PC3-8500 → 1066)' },
  { category: 'perfmon', label: 'Ngưỡng cần nâng cấp', value: 'RAM < 10% trống • CPU > 80% • HDD 40–50%' },
  { category: 'Inverter', label: 'Ngõ vào → Ngõ ra CCFL', value: '12–15V, On/Off 3.3V → 600–1000 VAC' },
  { category: 'Cell Pin', label: 'Thứ tự Tháo ↔ Hàn lại', value: 'Tháo: VH,VM,VL→+B,GND • Hàn: GND→+B→VL,VM,VH' },
  { category: 'Adapter', label: 'Chuẩn thay thế Switching', value: 'Áp sai số ≤ ±5% • Dòng ≥ zin • Đúng cực tính' },
];
