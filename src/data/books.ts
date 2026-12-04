import type { Book } from './types';
import { DIEN_TU_CO_BAN_BOOK } from './books/dienTuCoBan';
import { PC_REPAIR_BOOK } from './books/suaChuaMayTinh';
import { LAPTOP_REPAIR_BOOK } from './books/suaChuaMayTinhNangCao';

export type {
  Book,
  BookAccent,
  BookFormula,
  Chapter,
  InsulationMaterial,
  Stage,
  TocItem,
} from './types';

export const BOOKS: Book[] = [
  DIEN_TU_CO_BAN_BOOK,
  PC_REPAIR_BOOK,
  LAPTOP_REPAIR_BOOK,
  {
    id: 'dien-tu-cong-suat-dcn-cd',
    code: 'MĐ-ĐTCS',
    title: 'Điện Tử Công Suất',
    subtitle: 'Chỉnh lưu có điều khiển (SCR/Thyristor), Triac, IGBT, bộ biến đổi DC-DC và nghịch lưu biến tần',
    profession: 'Điện Công Nghiệp',
    level: 'Cao Đẳng',
    authors: 'Giáo trình chuẩn Tổng cục GDNN',
    pageRange: 'Sắp cập nhật',
    accent: 'amber',
    status: 'coming-soon',
    chapters: [],
    formulas: [],
  },
  {
    id: 'ky-thuat-xung-so-dcn-cd',
    code: 'MĐ-XUNGSO',
    title: 'Kỹ Thuật Xung – Số',
    subtitle: 'Hệ đếm nhị phân, cổng logic cơ bản, đại số Boole, mạch tổ hợp, Flip-Flop, bộ đếm và thanh ghi',
    profession: 'Điện Công Nghiệp',
    level: 'Cao Đẳng',
    authors: 'Giáo trình chuẩn Tổng cục GDNN',
    pageRange: 'Sắp cập nhật',
    accent: 'emerald',
    status: 'coming-soon',
    chapters: [],
    formulas: [],
  },
  {
    id: 'trang-bi-dien-plc-dcn-cd',
    code: 'MĐ-PLC',
    title: 'Trang Bị Điện & Điều Khiển PLC',
    subtitle: 'Khí cụ điện đóng cắt, mạch khởi động sao-tam giác, lập trình Ladder PLC công nghiệp',
    profession: 'Điện Công Nghiệp',
    level: 'Cao Đẳng',
    authors: 'Giáo trình chuẩn Tổng cục GDNN',
    pageRange: 'Sắp cập nhật',
    accent: 'violet',
    status: 'coming-soon',
    chapters: [],
    formulas: [],
  },
];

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
