# CiviWork - Hệ thống Quản lý Thu-Chi và Chấm Công

## Mô tả dự án

CiviWork là hệ thống quản lý công trình dân dụng, tập trung vào:
- Quản lý nhân sự theo vai trò (Đội trưởng / Thợ chính, Thợ xây, Thợ phụ, Thuê ngoài)
- Chấm công hàng ngày (Full / Half / None) và lưu chứng từ (ảnh, GPS,...)
- Quản lý thu theo milestone/giai đoạn công trình
- Quản lý chi: lương, ăn uống, vật tư, thuê ngoài, phát sinh
- Tính toán payroll (bảng lương) và phân bổ phụ cấp trách nhiệm (Đội trưởng) theo yêu cầu: **1.500.000₫/tháng**
- Báo cáo thu/chi/lợi nhuận theo project và theo stage

## Công nghệ sử dụng

- **Frontend**: Next.js 14 với App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React, Heroicons
- **UI Components**: Custom components với class-variance-authority

## Cài đặt và chạy dự án

### Yêu cầu hệ thống
- Node.js 18+ 
- npm hoặc yarn

### Cài đặt dependencies
```bash
npm install
```

### Chạy development server
```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt.

### Đăng nhập demo
- **Tên đăng nhập**: admin
- **Mật khẩu**: admin123

## Cấu trúc dự án

```
src/
├── app/                    # App Router pages
│   ├── attendance/         # Trang chấm công
│   ├── employees/          # Trang quản lý nhân viên
│   ├── expenses/           # Trang quản lý thu chi
│   ├── login/              # Trang đăng nhập
│   ├── payroll/            # Trang tính lương
│   ├── projects/           # Trang quản lý dự án
│   ├── reports/            # Trang báo cáo
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Trang chủ
├── components/             # React components
│   ├── layout/             # Layout components
│   └── ui/                 # UI components tái sử dụng
├── lib/                    # Utility functions
└── types/                  # TypeScript type definitions
```

## Tính năng chính

### 1. Quản lý nhân viên
- CRUD operations cho nhân viên
- Phân loại vai trò: Đội trưởng, Thợ chính, Thợ phụ, Thuê ngoài
- Quản lý lương theo ngày và phụ cấp trách nhiệm

### 2. Quản lý dự án
- Tạo và quản lý dự án
- Quản lý giai đoạn (milestones) với % và giá trị
- Theo dõi tiến độ dự án

### 3. Chấm công
- Chấm công hàng ngày với 3 trạng thái: FULL, HALF, NONE
- Bulk fill cho nhiều nhân viên cùng lúc
- Upload chứng từ (ảnh, GPS)
- Quản lý ăn uống

### 4. Tính lương
- Tính lương theo ngày làm thực tế
- Phụ cấp trách nhiệm: 1.500.000₫/tháng cho đội trưởng
- Prorate phụ cấp theo số ngày làm
- Phân bổ phụ cấp cho nhiều dự án

### 5. Quản lý thu chi
- Quản lý các loại chi phí: Lương, Ăn uống, Vật tư, Thuê ngoài, Phát sinh
- Upload hóa đơn
- Liên kết chi phí với dự án và giai đoạn

### 6. Báo cáo
- Báo cáo theo dự án
- Báo cáo lương theo kỳ
- Báo cáo dòng tiền
- Phân tích lợi nhuận

## Thuật toán tính lương

### Tính lương cơ bản
```
effective_days = days_full + 0.5 * days_half
base_pay = effective_days * daily_rate
```

### Tính phụ cấp trách nhiệm
```
allowance_for_period = monthly_allowance * (effective_days / total_days_in_period)
```

### Phân bổ phụ cấp cho nhiều dự án
```
allowance_allocated_to_project = allowance_for_period * (effective_days_on_project / effective_days_total)
```

## Database Schema

Dự án sử dụng các bảng chính:
- `employees` - Thông tin nhân viên
- `projects` - Thông tin dự án
- `project_stages` - Giai đoạn dự án
- `attendances` - Chấm công
- `expenses` - Chi phí
- `invoices` - Hóa đơn thu
- `payrolls` - Bảng lương
- `payroll_items` - Chi tiết lương

## API Endpoints (Dự kiến)

- `POST /api/auth/login` - Đăng nhập
- `GET /api/employees` - Lấy danh sách nhân viên
- `POST /api/employees` - Tạo nhân viên
- `GET /api/projects` - Lấy danh sách dự án
- `POST /api/projects` - Tạo dự án
- `POST /api/attendances` - Chấm công
- `POST /api/expenses` - Tạo chi phí
- `POST /api/payrolls/generate` - Tính lương
- `GET /api/reports` - Báo cáo

## Phát triển tiếp

### MVP đã hoàn thành
- ✅ Giao diện đầy đủ các trang chính
- ✅ Components UI tái sử dụng
- ✅ Logic tính lương và phân bổ phụ cấp
- ✅ Responsive design với Tailwind CSS

### Cần phát triển tiếp
- [ ] Kết nối với database thực (PostgreSQL/MongoDB)
- [ ] Authentication & Authorization
- [ ] API endpoints backend
- [ ] Upload file (ảnh, hóa đơn)
- [ ] Export báo cáo PDF/Excel
- [ ] Mobile app/PWA
- [ ] Push notifications
- [ ] OCR cho hóa đơn

## Đóng góp

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Liên hệ

- Email: support@civiwork.com
- Website: https://civiwork.com

---

**Lưu ý**: Đây là phiên bản prototype/demo. Để sử dụng trong production cần phát triển thêm backend API và database.
