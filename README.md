# EV Dealer Management System

Hệ thống quản lý đại lý xe điện (Electric Vehicle Dealer Management System) - Frontend Application

## 🚀 Tính năng chính

### 👑 Admin (EVM Staff, Admin)
- Quản lý toàn bộ catalog xe
- Quản lý đơn hàng, khách hàng, đại lý
- Quản lý giá bán buôn, khuyến mãi
- Quản lý users và permissions
- Báo cáo tổng hợp (Sales, Inventory, Forecast, Debt)
- Quản lý tồn kho toàn hệ thống

### 👔 Manager (Dealer Manager)
- Quản lý đơn hàng (approve/reject)
- Quản lý nhân viên (Staff Management)
- Quản lý khách hàng trong dealership
- Xem và quản lý mục tiêu bán hàng
- Xem công nợ đại lý
- Báo cáo đại lý (Sales, Staff Performance, Forecast, Debt)

### 👤 Staff (Dealer Staff)
- Tạo và quản lý đơn hàng của mình
- Tạo và quản lý báo giá
- Quản lý khách hàng của mình
- Đặt lịch lái thử
- Gửi và xem phản hồi/khiếu nại
- Xem tracking giao hàng
- Báo cáo cá nhân (Sales, Commission, Forecast, Debt)

## 🆕 8 Tính năng mới

1. **So Sánh Xe** - So sánh 2-4 xe (tích hợp trong trang Vehicles)
2. **Báo Giá** - Quản lý báo giá (Staff & Manager)
3. **Hợp Đồng** - Quản lý hợp đồng (All roles)
4. **Lịch Lái Thử** - Đặt lịch và quản lý lịch lái thử (All roles)
5. **Phản Hồi/Khiếu Nại** - Gửi và quản lý phản hồi (All roles)
6. **Giá Bán Buôn** - Quản lý giá bán buôn (Admin only)
7. **Mục Tiêu Bán Hàng** - Quản lý mục tiêu (Manager & Admin)
8. **Công Nợ Đại Lý** - Quản lý công nợ (Manager & Admin)
9. **Tracking Giao Hàng** - Theo dõi giao hàng (All roles)

## 🛠️ Công nghệ sử dụng

- **React 18** - UI Framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router v6** - Routing
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Recharts** - Charts & Analytics
- **Axios** - HTTP client
- **next-themes** - Dark mode support

## 📦 Cài đặt

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔐 Demo Accounts

- **Admin**: `admin@test.com` / `password`
- **Manager**: `manager@test.com` / `password`
- **Staff**: `staff@test.com` / `password`

## 📋 Phân quyền

Xem chi tiết phân quyền trong file `FEATURE_ROLES_MATRIX.md`

## 🎨 Design System

- **Theme**: VinFast Light Theme
- **Colors**: Primary Blue (#00A0E9), Secondary Orange (#FF6B35)
- **Components**: Shadcn UI inspired components
- **Animations**: Framer Motion

## 📝 License

Private - All rights reserved

