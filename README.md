# EE-LAB — Thư Viện Giáo Trình & Phòng Lab Ảo

Ứng dụng web học tập, mô phỏng mạch và thực hành kỹ thuật theo chuẩn giáo trình nghề (Điện – Điện tử & Kỹ thuật Máy tính), thiết kế tối giản và tối ưu cho cả **Desktop** lẫn **Mobile**.

- **Website:** `https://engr.ezerway.com`
- **Tech stack:** Astro (`output: 'static'`), React 19, TypeScript, Tailwind CSS v4, shadcn/ui (`@base-ui/react`), Lucide Icons, `pnpm`.

---

## Giáo trình đã tích hợp

| Mã môn | Tên giáo trình | Nghề | Trình độ | Nội dung |
|---|---|---|---|---|
| `MĐ 11` | **Điện Tử Cơ Bản** | Điện Công Nghiệp | Cao Đẳng | 5 bài + Boss Rush (25 màn) — Trang 8–94 |
| `MĐ 16` | **Sửa Chữa Máy Tính** | Kỹ Thuật Sửa Chữa, Lắp Ráp Máy Tính | Trung Cấp | 8 bài + Boss Rush (17 màn) — Trang 1–57 |
| `MĐ 27` | **Sửa Chữa Máy Tính Nâng Cao** *(Laptop)* | Kỹ Thuật Sửa Chữa, Lắp Ráp Máy Tính | Cao Đẳng | 8 bài + Boss Rush (18 màn) — Trang 10–159 |

*(Ngoài ra có sẵn khung lộ trình mở rộng các môn tiếp theo trong `src/data/books.ts`.)*

---

## Tính năng chính

- **Thư viện đa giáo trình:** Tìm kiếm theo tên sách/mã môn/nghề, lọc theo trạng thái (`Sẵn sàng` / `Sắp có`) và trình độ (`Trung Cấp` / `Cao Đẳng`), theo dõi tiến độ toàn thư viện và từng cuốn.
- **UI tối giản cho Desktop & Mobile:**
  - **Desktop:** Header 1 hàng gọn nhẹ, sidebar danh sách bài học & mục lục cố định (`sticky`), màn hình rộng hiển thị song song **Nhiệm vụ** và **Bàn đo & Mạch**.
  - **Mobile:** Thanh điều hướng đáy (**Bottom Nav**) hỗ trợ `safe-area`, hộp thoại chọn nhanh Sách/Bài học, dải màn chơi cuộn ngang và chuyển đổi nhanh giữa 2 tab **Nhiệm vụ** / **Bàn đo & Mạch**.
- **Bàn thí nghiệm ảo (Virtual Bench):**
  - 18 sơ đồ mạch & sơ đồ khối SVG động (Điện tử cơ bản, PC Desktop và Laptop chuyên sâu như Centrino, BGA 3 vùng nhiệt, chuỗi 5 nguồn Mainboard, Inverter 600–1000 VAC, Cell Pin/Adapter).
  - Đồng hồ đo VOM (Điện áp, Dòng điện, Tần số), máy hiện sóng **Oscilloscope CH1/CH2** (`<canvas>`) và thanh trượt tham số thời gian thực.
- **Sổ Tay Tra Cứu theo từng giáo trình:**
  - Tổng hợp công thức & quy tắc cốt lõi của giáo trình đang học.
  - Công cụ tính trị số điện trở 4 vòng màu tương tác.
  - Bảng tra vật liệu cách điện.
- **Lưu tiến độ tự động (`localStorage`):** Lưu XP, trạng thái hoàn thành từng màn và cuốn sách đang học.

---

## Cài đặt & Chạy local

Yêu cầu **Node.js >= 22** và **pnpm** (`packageManager: pnpm@12.16.1`).

```bash
# 1. Cài đặt dependencies
pnpm install

# 2. Chạy môi trường development
pnpm dev

# 3. Build bản production tĩnh (xuất ra thư mục dist/)
pnpm build

# 4. Xem thử bản production build
pnpm preview
```

---

## Cấu trúc thư mục

```text
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Auto build & deploy lên VPS qua rsync/SSH
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/                         # Components shadcn/ui (Button, Dialog, Select, Slider, Tabs...)
│   │   ├── BookLibrary.tsx             # Màn hình Thư viện đa sách, tìm kiếm & bộ lọc
│   │   ├── CircuitSchematic.tsx        # Bộ render sơ đồ mạch & khối SVG động (EE, PC, Laptop)
│   │   ├── HandbookDialog.tsx          # Sổ tay tra cứu (Công thức, Mã màu R, Vật liệu cách điện)
│   │   ├── LabApp.tsx                  # Khung ứng dụng chính, điều hướng Desktop/Mobile & Quiz Engine
│   │   └── OscilloscopeBench.tsx       # Đồng hồ VOM, máy hiện sóng <canvas> & thanh trượt tham số
│   ├── data/
│   │   ├── books/
│   │   │   ├── dienTuCoBan.ts          # Giáo trình Điện Tử Cơ Bản (MĐ 11)
│   │   │   ├── suaChuaMayTinh.ts       # Giáo trình Sửa Chữa Máy Tính (MĐ 16)
│   │   │   └── suaChuaMayTinhNangCao.ts# Giáo trình Sửa Chữa Máy Tính Nâng Cao – Laptop (MĐ 27)
│   │   ├── books.ts                    # Danh mục BOOKS trung tâm & helper tính tiến độ
│   │   ├── referenceTables.ts          # Bảng tra vật liệu cách điện dùng chung
│   │   └── types.ts                    # Định nghĩa TypeScript (Book, Chapter, Stage, TocItem...)
│   ├── layouts/
│   │   └── BaseLayout.astro            # Layout HTML5, viewport-fit=cover & font JetBrains Mono
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   └── index.astro                 # Entrypoint mount LabApp (client:load)
│   └── styles/
│       └── global.css                  # Tailwind CSS v4 & Dark Minimal Theme
├── astro.config.mjs
├── components.json
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.json
```

---

## Thêm giáo trình mới

1. Tạo file mới trong `src/data/books/<tenSach>.ts` và export hằng số kiểu `Book` (dùng tiền tố riêng cho `stage.id` để tránh trùng key lưu trong `localStorage`).
2. Đăng ký sách vào mảng `BOOKS` trong `src/data/books.ts`.
3. *(Tuỳ chọn)* Thêm sơ đồ SVG tương ứng vào `src/components/CircuitSchematic.tsx`.
4. Chạy `pnpm build` để kiểm tra TypeScript và bundle tĩnh.

---

## Auto Deploy lên VPS (GitHub Actions)

Workflow tại `.github/workflows/deploy.yml` tự động build và đồng bộ thư mục `dist/` lên VPS tại `/home/ezerway-engr/htdocs/engr.ezerway.com` mỗi khi `push` lên nhánh `main` (hoặc chạy thủ công qua tab **Actions → Deploy to VPS → Run workflow**).

### Cấu hình GitHub Secrets

Vào **Repository → Settings → Secrets and variables → Actions → New repository secret** và thêm:

| Secret | Bắt buộc | Mô tả |
|---|---|---|
| `VPS_HOST` | Có | IP hoặc domain của VPS |
| `VPS_USER` | Có | User SSH (`ezerway-engr` hoặc `root`) |
| `VPS_SSH_KEY` | Có | Private SSH key tương ứng với public key đã cài trên VPS |
| `VPS_PORT` | Không | Cổng SSH (mặc định `22`) |

> **Lưu ý:** Nếu đặt `VPS_USER=root`, workflow sẽ tự động chạy `chown -R ezerway-engr:ezerway-engr` sau khi `rsync` để đảm bảo đúng quyền sở hữu file trên CloudPanel.
