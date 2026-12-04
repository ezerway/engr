import type { Book } from '../types';

export const DIEN_TU_CONG_SUAT_BOOK: Book = {
  id: 'dien-tu-cong-suat-dcn-cd',
  code: 'MĐ-ĐTCS',
  title: 'Điện Tử Công Suất',
  subtitle:
    'Chỉnh lưu có điều khiển (SCR/Thyristor), Triac/Diac, bộ biến đổi DC-DC PWM và nghịch lưu IGBT biến tần',
  profession: 'Điện Công Nghiệp',
  level: 'Cao Đẳng',
  authors: 'Giáo trình chuẩn Tổng cục GDNN',
  pageRange: 'Tr. 6–128',
  accent: 'amber',
  status: 'available',
  formulas: [
    {
      title: 'Chỉnh lưu cầu 1 pha có điều khiển (tải R)',
      text: 'Ud = 0,45 · U2 · (1 + cos α) với góc kích α từ 0° đến 180°. Khi α = 0° (kích ngay đầu bán kỳ) thì Ud đạt cực đại 0,9·U2.',
    },
    {
      title: 'Điều kiện mở & khóa Thyristor (SCR)',
      text: 'Mở SCR cần đồng thời UAK > 0 và có xung dòng kích dương IG vào cực G. Khóa SCR bằng cách giảm dòng IA xuống dưới dòng duy trì IH hoặc đặt điện áp ngược UAK < 0.',
    },
    {
      title: 'Bộ giảm áp Buck DC-DC (chế độ liên tục)',
      text: 'Vo = D · Vin, với chu kỳ công tác D = Ton / T (0 < D < 1). Hiệu suất đạt 85–95%, vượt xa ổn áp tuyến tính.',
    },
    {
      title: 'Tốc độ động cơ không đồng bộ 3 pha qua Biến tần',
      text: 'n = 60 · f / p (vòng/phút), trong đó f là tần số ngõ ra biến tần (Hz), p là số đôi cực từ. Luôn giữ tỉ số V/f = const để tránh bão hòa mạch từ.',
    },
    {
      title: 'Mạch Snubber R-C bảo vệ Triac/SCR',
      text: 'Mắc song song giữa MT1–MT2 (hoặc A–K) để hạn chế tốc độ tăng điện áp dv/dt, ngăn linh kiện tự mở ngoài ý muốn trên tải cảm.',
    },
  ],
  chapters: [
    {
      id: 'pe_ch1',
      code: 'Bài 1',
      pages: 'Tr. 6–44',
      title: 'Linh Kiện Công Suất: SCR, Triac & IGBT',
      subtitle: 'Đặc tuyến V-A, điều kiện mở/khóa và mạch bảo vệ dv/dt, di/dt',
      toc: [
        { sec: '1.1', name: 'Cấu tạo & nguyên lý hoạt động của Thyristor (SCR)', page: 8 },
        { sec: '1.2', name: 'Triac, Diac và ứng dụng điều áp xoay chiều', page: 22 },
        { sec: '1.3', name: 'MOSFET công suất & IGBT trong đóng cắt tần số cao', page: 34 },
      ],
      stages: [
        {
          id: 'pe_1_1',
          tier: 1,
          tierName: 'Cấp 1 • Nguyên lý SCR',
          sectionRef: 'Mục 1.1 • Tr. 10',
          title: 'Điều kiện mở và khóa Thyristor (SCR)',
          circuitType: 'power-scr',
          sliderLabel: 'Góc kích pha α',
          sliderMin: 0,
          sliderMax: 180,
          sliderDefault: 60,
          sliderUnit: '°',
          meters: { v: '148 V', i: '4.5 A', f: '50 Hz' },
          waveMode: 'sine',
          context:
            'Một mạch chỉnh lưu bán kỳ dùng SCR đang dẫn dòng ổn định qua tải trở. Kỹ thuật viên ngắt tín hiệu xung kích ở cực điều khiển G (IG = 0) nhưng thấy dòng tải vẫn tiếp tục chạy.',
          question:
            'Vì sao SCR không tự ngắt ngay khi rút xung kích IG = 0, và cách nào để khóa SCR?',
          options: [
            'Vì SCR bị chập cực A-K; bắt buộc phải thay linh kiện mới',
            'SCR có đặc tính tự chốt khi đang dẫn; chỉ khóa khi giảm dòng IA < IH hoặc điện áp UAK đảo chiều âm',
            'Vì tụ lọc ngõ ra quá nhỏ nên không đủ xả điện tích cực G',
            'Cần cấp thêm một xung âm rất lớn vào cực G giống như Transistor BJT',
          ],
          correct: 1,
          explanation:
            'Thyristor (SCR) là phần tử bán điều khiển: sau khi đã mở dẫn, cực G mất tác dụng điều khiển. SCR chỉ khóa lại khi dòng điện chạy qua nó giảm nhỏ hơn dòng duy trì IH hoặc điện áp UAK chuyển sang phân cực ngược.',
        },
        {
          id: 'pe_1_2',
          tier: 2,
          tierName: 'Cấp 2 • Điều áp Triac',
          sectionRef: 'Mục 1.2 • Tr. 24',
          title: 'Vai trò của Diac và mạch Snubber R-C trong mạch Dimmer Triac',
          circuitType: 'power-triac',
          sliderLabel: 'Mức công suất Dimmer',
          sliderMin: 10,
          sliderMax: 100,
          sliderDefault: 65,
          sliderUnit: '%',
          meters: { v: '165 V', i: '2.8 A', f: '50 Hz' },
          waveMode: 'amp-sine',
          context:
            'Mạch điều chỉnh tốc độ quạt trần dùng Triac BTA16 kết hợp Diac DB3 (ngưỡng ~32V). Khi chuyển sang điều khiển tải cảm như động cơ, Triac thường bị tự kích mở loạn.',
          question:
            'Giải pháp chuẩn trong kỹ thuật điện tử công suất để chống tự mở Triac do xung áp dv/dt trên tải cảm là gì?',
          options: [
            'Mắc thêm mạch Snubber R-C nối tiếp song song với hai cực MT1–MT2 của Triac',
            'Thay Diac DB3 bằng một đi-ốt chỉnh lưu 1N4007 thường',
            'Nối tắt cực G của Triac xuống mass để triệt nhiễu',
            'Giảm điện áp nguồn lưới từ 220V xuống 110V',
          ],
          correct: 0,
          explanation:
            'Trên tải cảm, điện áp và dòng điện lệch pha tạo ra tốc độ biến thiên điện áp dv/dt lớn làm Triac tự mở. Mạch Snubber (R nối tiếp C) mắc song song MT1–MT2 giúp dập xung dv/dt an toàn.',
        },
      ],
    },
    {
      id: 'pe_ch2',
      code: 'Bài 2',
      pages: 'Tr. 45–86',
      title: 'Bộ Biến Đổi DC-DC & Nguồn Xung PWM',
      subtitle: 'Mạch Buck giảm áp, Boost tăng áp và điều chế độ rộng xung',
      toc: [
        { sec: '2.1', name: 'Nguyên lý băm xung áp một chiều (Chopper)', page: 48 },
        { sec: '2.2', name: 'Mạch Buck giảm áp & cuộn cảm tích năng lượng', page: 60 },
        { sec: '2.3', name: 'Tổn hao đóng cắt và chọn đi-ốt xung Schottky', page: 74 },
      ],
      stages: [
        {
          id: 'pe_2_1',
          tier: 2,
          tierName: 'Cấp 2 • Tính toán Buck',
          sectionRef: 'Mục 2.2 • Tr. 62',
          title: 'Tính điện áp ngõ ra mạch Buck DC-DC theo chu kỳ D',
          circuitType: 'power-dcdc-buck',
          sliderLabel: 'Chu kỳ công tác PWM (D)',
          sliderMin: 10,
          sliderMax: 90,
          sliderDefault: 25,
          sliderUnit: '%',
          meters: { v: '6.0 V', i: '3.0 A', f: '100 kHz' },
          waveMode: 'square',
          context:
            'Một mạch nguồn hạ áp Buck hoạt động ở chế độ dòng liên tục với điện áp ngõ vào Vin = 24VDC, tần số đóng cắt f = 100kHz và chu kỳ xung PWM là D = 25%.',
          question: 'Điện áp một chiều trung bình ở ngõ ra Vo (bỏ qua tổn hao) là bao nhiêu?',
          options: ['12,0 VDC', '6,0 VDC', '18,0 VDC', '3,3 VDC'],
          correct: 1,
          explanation:
            'Với mạch Buck lý tưởng ở chế độ dòng liên tục: Vo = D · Vin = 0,25 × 24V = 6,0 VDC.',
        },
        {
          id: 'pe_2_2',
          tier: 3,
          tierName: 'Cấp 3 • Bảo vệ dòng tự do',
          sectionRef: 'Mục 2.3 • Tr. 75',
          title: 'Chức năng của đi-ốt hoàn năng lượng (Freewheeling Diode) trong mạch Buck',
          circuitType: 'power-dcdc-buck',
          sliderLabel: 'Chu kỳ công tác PWM (D)',
          sliderMin: 10,
          sliderMax: 90,
          sliderDefault: 50,
          sliderUnit: '%',
          meters: { v: '12.0 V', i: '4.0 A', f: '100 kHz' },
          waveMode: 'dc-clean',
          context:
            'Trong mạch Buck, khi MOSFET khóa (giai đoạn Toff), cuộn cảm L sinh sức điện động tự cảm để duy trì dòng điện đi qua tải.',
          question:
            'Vì sao phải dùng đi-ốt Schottky (hoặc đi-ốt phục hồi nhanh) cho D0 thay vì đi-ốt 1N4007 thường ở tần số 100kHz?',
          options: [
            'Vì 1N4007 có thời gian phục hồi ngược (trr) quá chậm, gây nóng nổ và giảm hiệu suất nghiêm trọng ở tần số cao',
            'Vì 1N4007 chỉ chịu được điện áp tối đa 5V',
            'Vì đi-ốt Schottky có điện áp rơi thuận lớn hơn 2V nên ổn áp tốt hơn',
            'Không có khác biệt, có thể dùng 1N4007 cho mọi mạch nguồn xung',
          ],
          correct: 0,
          explanation:
            '1N4007 là đi-ốt chỉnh lưu tần số lưới (50/60Hz) có thời gian phục hồi ngược rất lớn. Ở 100kHz cần dùng đi-ốt Schottky (sụt áp thấp ~0,3V, gần như không có trr) hoặc Fast Recovery Diode.',
        },
      ],
    },
    {
      id: 'pe_ch3',
      code: 'Bài 3',
      pages: 'Tr. 87–128',
      title: 'Nghịch Lưu IGBT & Biến Tần Công Nghiệp',
      subtitle: 'Cấu trúc biến tần AC-DC-AC, điều khiển SPWM và luật V/f',
      toc: [
        { sec: '3.1', name: 'Sơ đồ khối biến tần: Chỉnh lưu – DC Bus – Nghịch lưu', page: 90 },
        { sec: '3.2', name: 'Điều chế SPWM bằng cầu 6 IGBT', page: 104 },
        { sec: '3.3', name: 'Luật điều khiển V/f = const & hãm động năng', page: 116 },
      ],
      stages: [
        {
          id: 'pe_3_1',
          tier: 3,
          tierName: 'Cấp 3 • Luật V/f',
          sectionRef: 'Mục 3.3 • Tr. 118',
          title: 'Tại sao biến tần phải giữ tỉ số V/f không đổi khi giảm tần số?',
          circuitType: 'power-inverter-igbt',
          sliderLabel: 'Tần số ngõ ra biến tần f',
          sliderMin: 5,
          sliderMax: 60,
          sliderDefault: 25,
          sliderUnit: 'Hz',
          meters: { v: '190 V', i: '8.2 A', f: '25 Hz' },
          waveMode: 'amp-sine',
          context:
            'Một động cơ 3 pha định mức 380V / 50Hz được điều tốc xuống 25Hz bằng biến tần để chạy băng tải ở nửa tốc độ định mức.',
          question:
            'Nếu giảm tần số xuống 25Hz mà vẫn giữ nguyên điện áp 380V (không giữ V/f = const), hiện tượng gì sẽ xảy ra với động cơ?',
          options: [
            'Động cơ chạy mát hơn và tiết kiệm điện gấp đôi',
            'Từ thông mạch từ tăng vọt gây bão hòa lõi thép, dòng từ hóa tăng rất lớn làm quá dòng và cháy cuộn dây',
            'Động cơ tự động đảo chiều quay ngược lại',
            'Tốc độ động cơ tăng gấp đôi lên 3000 vòng/phút',
          ],
          correct: 1,
          explanation:
            'Từ thông Φ tỉ lệ thuận với tỉ số V/f. Khi giảm f xuống 25Hz mà giữ nguyên V = 380V, từ thông tăng gấp đôi gây bão hòa mạch từ, dòng điện tăng vọt làm quá nhiệt/cháy động cơ. Biến tần phải hạ áp tương ứng xuống ~190V.',
        },
        {
          id: 'pe_boss_1',
          tier: 4,
          tierName: 'Cấp 4 • Boss Công Suất',
          sectionRef: 'Tổng hợp MĐ-ĐTCS',
          title: 'Tính tốc độ đồng bộ động cơ 4 cực chạy qua biến tần ở 40Hz',
          circuitType: 'power-inverter-igbt',
          sliderLabel: 'Tần số biến tần f',
          sliderMin: 10,
          sliderMax: 60,
          sliderDefault: 40,
          sliderUnit: 'Hz',
          meters: { v: '304 V', i: '7.5 A', f: '40 Hz' },
          waveMode: 'amp-sine',
          context:
            'Động cơ không đồng bộ 3 pha có 4 cực từ (tức số đôi cực p = 2) đang được cấp nguồn bởi biến tần cài đặt tần số f = 40Hz.',
          question: 'Tốc độ từ trường quay đồng bộ n0 của động cơ ở tần số 40Hz là bao nhiêu?',
          options: ['600 vòng/phút', '1.200 vòng/phút', '1.500 vòng/phút', '2.400 vòng/phút'],
          correct: 1,
          explanation:
            'Áp dụng công thức n0 = 60 · f / p = (60 × 40) / 2 = 1.200 vòng/phút (ở 50Hz động cơ 4 cực có tốc độ đồng bộ là 1.500 vòng/phút).',
        },
      ],
    },
  ],
};
