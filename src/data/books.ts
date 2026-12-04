import type { Book, BookSummary } from './types';

export type {
  Book,
  BookAccent,
  BookFormula,
  BookSummary,
  Chapter,
  CircuitType,
  InsulationMaterial,
  Stage,
  TocItem,
  WaveMode,
} from './types';

export const BOOK_SUMMARIES: BookSummary[] = [
  {
    id: 'dien-tu-co-ban-dcn-cd',
    code: 'MĐ 11',
    title: 'Điện Tử Cơ Bản',
    subtitle:
      'Vật liệu điện tử, linh kiện thụ động & bán dẫn (BJT, MOSFET, IC), khuếch đại, dao động và nguồn ổn áp',
    profession: 'Điện Công Nghiệp',
    level: 'Cao Đẳng',
    authors: 'Giáo trình chuẩn Tổng cục GDNN',
    pageRange: 'Tr. 8–94',
    accent: 'sky',
    status: 'available',
    chapterCount: 6,
    stageIds: [
      'b1-s1', 'b1-s2', 'b1-s3', 'b1-s4',
      'b2-s1', 'b2-s2', 'b2-s3', 'b2-s4',
      'b3-s1', 'b3-s2', 'b3-s3', 'b3-s4',
      'b4-s1', 'b4-s2', 'b4-s3', 'b4-s4',
      'b5-s1', 'b5-s2', 'b5-s3', 'b5-s4',
      'br-1', 'br-2', 'br-3', 'br-4', 'br-5',
    ],
    stageTiers: {
      'b1-s1': 1, 'b1-s2': 2, 'b1-s3': 3, 'b1-s4': 4,
      'b2-s1': 1, 'b2-s2': 2, 'b2-s3': 3, 'b2-s4': 4,
      'b3-s1': 1, 'b3-s2': 2, 'b3-s3': 3, 'b3-s4': 4,
      'b4-s1': 1, 'b4-s2': 2, 'b4-s3': 3, 'b4-s4': 4,
      'b5-s1': 1, 'b5-s2': 2, 'b5-s3': 3, 'b5-s4': 4,
      'br-1': 1, 'br-2': 2, 'br-3': 3, 'br-4': 4, 'br-5': 5,
    },
  },
  {
    id: 'sua-chua-may-tinh-tc-md16',
    code: 'MĐ 16',
    title: 'Sửa Chữa Máy Tính',
    subtitle:
      'Bảo dưỡng PC, cài đặt BIOS/CMOS, chẩn đoán POST, mainboard, RAM mã bíp, ổ cứng SATA/quang và phần mềm cứu hộ',
    profession: 'Kỹ Thuật Sửa Chữa, Lắp Ráp Máy Tính',
    level: 'Trung Cấp',
    authors: 'Giáo trình chuẩn Tổng cục GDNN',
    pageRange: 'Tr. 1–57',
    accent: 'emerald',
    status: 'available',
    chapterCount: 9,
    stageIds: [
      'pc-b1-s1', 'pc-b1-s2',
      'pc-b2-s1', 'pc-b2-s2',
      'pc-b3-s1', 'pc-b3-s2',
      'pc-b4-s1', 'pc-b4-s2',
      'pc-b5-s1', 'pc-b5-s2',
      'pc-b6-s1',
      'pc-b7-s1', 'pc-b7-s2',
      'pc-b8-s1', 'pc-b8-s2',
      'pc-boss-s1', 'pc-boss-s2',
    ],
    stageTiers: {
      'pc-b1-s1': 1, 'pc-b1-s2': 2,
      'pc-b2-s1': 1, 'pc-b2-s2': 2,
      'pc-b3-s1': 1, 'pc-b3-s2': 3,
      'pc-b4-s1': 1, 'pc-b4-s2': 3,
      'pc-b5-s1': 2, 'pc-b5-s2': 3,
      'pc-b6-s1': 1,
      'pc-b7-s1': 2, 'pc-b7-s2': 2,
      'pc-b8-s1': 1, 'pc-b8-s2': 3,
      'pc-boss-s1': 4, 'pc-boss-s2': 4,
    },
  },
  {
    id: 'sua-chua-may-tinh-nang-cao-cd-md27',
    code: 'MĐ 27',
    title: 'Sửa Chữa Máy Tính Nâng Cao',
    subtitle:
      'Kiến trúc Laptop Centrino, tháo lắp, đóng chip BGA 3 vùng nhiệt, chuỗi 5 nguồn Mainboard, cao áp LCD & cell Pin',
    profession: 'Kỹ Thuật Sửa Chữa, Lắp Ráp Máy Tính',
    level: 'Cao Đẳng',
    authors: 'Giáo trình chuẩn Tổng cục GDNN',
    pageRange: 'Tr. 10–159',
    accent: 'violet',
    status: 'available',
    chapterCount: 9,
    stageIds: [
      'lt-b1-s1', 'lt-b1-s2',
      'lt-b2-s1', 'lt-b2-s2',
      'lt-b3-s1', 'lt-b3-s2',
      'lt-b4-s1', 'lt-b4-s2',
      'lt-b5-s1', 'lt-b5-s2',
      'lt-b6-s1', 'lt-b6-s2',
      'lt-b7-s1', 'lt-b7-s2',
      'lt-b8-s1', 'lt-b8-s2',
      'lt-boss-s1', 'lt-boss-s2',
    ],
    stageTiers: {
      'lt-b1-s1': 1, 'lt-b1-s2': 2,
      'lt-b2-s1': 1, 'lt-b2-s2': 2,
      'lt-b3-s1': 1, 'lt-b3-s2': 2,
      'lt-b4-s1': 1, 'lt-b4-s2': 2,
      'lt-b5-s1': 1, 'lt-b5-s2': 2,
      'lt-b6-s1': 1, 'lt-b6-s2': 2,
      'lt-b7-s1': 1, 'lt-b7-s2': 2,
      'lt-b8-s1': 1, 'lt-b8-s2': 2,
      'lt-boss-s1': 1, 'lt-boss-s2': 2,
    },
  },
  {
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
    chapterCount: 3,
    stageIds: ['pe_1_1', 'pe_1_2', 'pe_2_1', 'pe_2_2', 'pe_3_1', 'pe_boss_1'],
    stageTiers: {
      pe_1_1: 1,
      pe_1_2: 2,
      pe_2_1: 2,
      pe_2_2: 3,
      pe_3_1: 3,
      pe_boss_1: 4,
    },
  },
  {
    id: 'ky-thuat-xung-so-dcn-cd',
    code: 'MĐ-XUNGSO',
    title: 'Kỹ Thuật Xung – Số',
    subtitle:
      'Hệ đếm nhị phân/Hex, đại số Boole, cổng logic vạn năng, mạch tổ hợp, Flip-Flop, bộ đếm và thanh ghi dịch',
    profession: 'Điện Công Nghiệp',
    level: 'Cao Đẳng',
    authors: 'Giáo trình chuẩn Tổng cục GDNN',
    pageRange: 'Tr. 5–112',
    accent: 'emerald',
    status: 'available',
    chapterCount: 3,
    stageIds: ['dg_1_1', 'dg_1_2', 'dg_2_1', 'dg_3_1', 'dg_boss_1'],
    stageTiers: {
      dg_1_1: 1,
      dg_1_2: 2,
      dg_2_1: 2,
      dg_3_1: 3,
      dg_boss_1: 4,
    },
  },
  {
    id: 'trang-bi-dien-plc-dcn-cd',
    code: 'MĐ-PLC',
    title: 'Trang Bị Điện & Điều Khiển PLC',
    subtitle:
      'Khí cụ điện đóng cắt, mạch khởi động động cơ 3 pha Sao – Tam giác, đảo chiều và lập trình Ladder PLC công nghiệp',
    profession: 'Điện Công Nghiệp',
    level: 'Cao Đẳng',
    authors: 'Giáo trình chuẩn Tổng cục GDNN',
    pageRange: 'Tr. 4–136',
    accent: 'violet',
    status: 'available',
    chapterCount: 2,
    stageIds: ['plc_1_1', 'plc_1_2', 'plc_2_1', 'plc_boss_1'],
    stageTiers: {
      plc_1_1: 1,
      plc_1_2: 2,
      plc_2_1: 2,
      plc_boss_1: 4,
    },
  },
];

const BOOK_LOADERS: Record<string, () => Promise<Book>> = {
  'dien-tu-co-ban-dcn-cd': () =>
    import('./books/dienTuCoBan').then((m) => m.DIEN_TU_CO_BAN_BOOK),
  'sua-chua-may-tinh-tc-md16': () =>
    import('./books/suaChuaMayTinh').then((m) => m.PC_REPAIR_BOOK),
  'sua-chua-may-tinh-nang-cao-cd-md27': () =>
    import('./books/suaChuaMayTinhNangCao').then((m) => m.LAPTOP_REPAIR_BOOK),
  'dien-tu-cong-suat-dcn-cd': () =>
    import('./books/dienTuCongSuat').then((m) => m.DIEN_TU_CONG_SUAT_BOOK),
  'ky-thuat-xung-so-dcn-cd': () =>
    import('./books/kyThuatXungSo').then((m) => m.KY_THUAT_XUNG_SO_BOOK),
  'trang-bi-dien-plc-dcn-cd': () =>
    import('./books/trangBiDienPlc').then((m) => m.TRANG_BI_DIEN_PLC_BOOK),
};

const bookCache = new Map<string, Book>();

export async function loadBookById(bookId: string): Promise<Book> {
  const cached = bookCache.get(bookId);
  if (cached) return cached;
  const loader = BOOK_LOADERS[bookId] ?? BOOK_LOADERS['dien-tu-co-ban-dcn-cd'];
  const book = await loader();
  bookCache.set(book.id, book);
  return book;
}

export function getBookStageCount(book: Book): number {
  return book.chapters.reduce((sum, chap) => sum + chap.stages.length, 0);
}

export function getBookCompletedCount(
  book: Book,
  completed: Record<string, boolean>
): number {
  return book.chapters.reduce(
    (sum, chap) => sum + chap.stages.filter((s) => Boolean(completed[s.id])).length,
    0
  );
}

export function getSummaryStageCount(summary: BookSummary): number {
  return summary.stageIds.length;
}

export function getSummaryCompletedCount(
  summary: BookSummary,
  completed: Record<string, boolean>
): number {
  return summary.stageIds.filter((id) => Boolean(completed[id])).length;
}

export function computeScoreFromSummaries(completed: Record<string, boolean>): number {
  let total = 0;
  for (const summary of BOOK_SUMMARIES) {
    for (const id of summary.stageIds) {
      if (completed[id]) {
        total += (summary.stageTiers[id] ?? 1) * 100;
      }
    }
  }
  return total;
}
