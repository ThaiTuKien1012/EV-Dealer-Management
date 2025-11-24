# 📊 BẢNG PHÂN QUYỀN TÍNH NĂNG THEO ROLE

## 🎯 TỔNG QUAN

| Tính Năng | Admin | Manager | Staff | Ghi Chú |
|-----------|-------|---------|-------|---------|
| **Dashboard** | ✅ | ✅ | ✅ | Role-specific dashboards |
| **Vehicles** | ✅ | ✅ | ✅ | View vehicle catalog |
| **So Sánh Xe** | ✅ | ✅ | ✅ | Compare 2-4 vehicles |
| **Orders** | ✅ | ✅ | ✅ | Role-specific order pages |
| **Báo Giá** | ❌ | ✅ | ✅ | Quotation management |
| **Hợp Đồng** | ✅ | ✅ | ✅ | Contract management |
| **Customers** | ✅ | ✅ | ✅ | Role-specific customer pages |
| **Lịch Lái Thử** | ✅ | ✅ | ✅ | Test drive booking |
| **Phản Hồi** | ✅ | ✅ | ✅ | Feedback/Complaint |
| **Dealerships** | ✅ | ❌ | ❌ | Admin only |
| **Giá Bán Buôn** | ✅ | ❌ | ❌ | Admin only |
| **Mục Tiêu** | ✅ | ✅ | ❌ | Sales targets |
| **Công Nợ** | ✅ | ✅ | ❌ | Dealer receivables |
| **Tracking** | ✅ | ✅ | ✅ | Delivery tracking |
| **Promotions** | ✅ | ❌ | ❌ | Admin only |
| **Reports** | ✅ | ✅ | ✅ | Role-specific reports |
| **Inventory** | ✅ | ✅ | ❌ | Inventory management |
| **Users & Permissions** | ✅ | ❌ | ❌ | Admin only |
| **Settings** | ✅ | ✅ | ❌ | Role-specific settings |
| **Staff Management** | ❌ | ✅ | ❌ | Manager only |

---

## 📋 CHI TIẾT THEO ROLE

### 👑 ADMIN (EVM Staff, Admin)

#### ✅ CÓ QUYỀN TRUY CẬP:

1. **Dashboard** - `/`
2. **Vehicles** - `/vehicles` - Quản lý toàn bộ catalog xe
3. **So Sánh Xe** - `/compare-vehicles` - So sánh xe
4. **Orders** - `/orders` - Quản lý tất cả đơn hàng
5. **Hợp Đồng** - `/contracts` - Quản lý hợp đồng
6. **Customers** - `/customers` - Quản lý tất cả khách hàng
7. **Lịch Lái Thử** - `/test-drive` - Xem và quản lý lịch lái thử
8. **Phản Hồi** - `/feedback` - Quản lý phản hồi/khiếu nại
9. **Dealerships** - `/dealerships` - Quản lý đại lý ⭐
10. **Giá Bán Buôn** - `/wholesale-pricing` - Quản lý giá bán buôn ⭐
11. **Mục Tiêu** - `/sales-targets` - Quản lý mục tiêu bán hàng
12. **Công Nợ** - `/dealer-receivables` - Quản lý công nợ đại lý
13. **Tracking** - `/delivery-tracking` - Theo dõi giao hàng
14. **Promotions** - `/promotions` - Quản lý khuyến mãi ⭐
15. **Reports** - `/reports` - Báo cáo tổng hợp (Sales, Inventory, Forecast, Debt)
16. **Inventory** - `/inventory` - Quản lý tồn kho toàn hệ thống
17. **Users & Permissions** - `/users` - Quản lý users và permissions ⭐
18. **Settings** - `/settings` - Cài đặt hệ thống

#### ❌ KHÔNG CÓ QUYỀN:

- **Báo Giá** - `/quotations` (Chỉ Staff & Manager)
- **Staff Management** - `/manager/staff` (Chỉ Manager)

---

### 👔 MANAGER (Dealer Manager)

#### ✅ CÓ QUYỀN TRUY CẬP:

1. **Dashboard** - `/` - Manager dashboard
2. **Vehicles** - `/vehicles` - Xem catalog xe
3. **So Sánh Xe** - `/compare-vehicles` - So sánh xe
4. **Orders** - `/manager/orders` - Quản lý đơn hàng (approve/reject)
5. **Báo Giá** - `/quotations` - Tạo và quản lý báo giá ⭐
6. **Hợp Đồng** - `/contracts` - Quản lý hợp đồng ⭐
7. **Customers** - `/manager/customers` - Quản lý khách hàng
8. **Lịch Lái Thử** - `/test-drive` - Quản lý lịch lái thử
9. **Phản Hồi** - `/feedback` - Quản lý phản hồi/khiếu nại
10. **Staff Management** - `/manager/staff` - Quản lý nhân viên ⭐
11. **Mục Tiêu** - `/sales-targets` - Xem và quản lý mục tiêu ⭐
12. **Công Nợ** - `/dealer-receivables` - Xem công nợ đại lý ⭐
13. **Tracking** - `/delivery-tracking` - Theo dõi giao hàng
14. **Inventory** - `/manager/inventory` - Quản lý tồn kho đại lý
15. **Reports** - `/manager/reports` - Báo cáo đại lý (Sales, Staff Performance, Forecast, Debt)
16. **Settings** - `/manager/settings` - Cài đặt đại lý

#### ❌ KHÔNG CÓ QUYỀN:

- **Dealerships** - `/dealerships` (Admin only)
- **Giá Bán Buôn** - `/wholesale-pricing` (Admin only)
- **Promotions** - `/promotions` (Admin only)
- **Users & Permissions** - `/users` (Admin only)
- **Admin Reports** - `/reports` (Chỉ Admin reports)

---

### 👤 STAFF (Dealer Staff)

#### ✅ CÓ QUYỀN TRUY CẬP:

1. **Dashboard** - `/` - Staff dashboard
2. **Vehicles** - `/vehicles` - Xem catalog xe (read-only)
3. **So Sánh Xe** - `/compare-vehicles` - So sánh xe ⭐
4. **Orders** - `/staff/orders` - Tạo và quản lý đơn hàng của mình
5. **Báo Giá** - `/quotations` - Tạo và quản lý báo giá ⭐
6. **Hợp Đồng** - `/contracts` - Tạo và quản lý hợp đồng ⭐
7. **My Customers** - `/my-customers` - Quản lý khách hàng của mình
8. **Lịch Lái Thử** - `/test-drive` - Đặt lịch và xem lịch lái thử ⭐
9. **Phản Hồi** - `/feedback` - Gửi và xem phản hồi/khiếu nại ⭐
10. **Tracking** - `/delivery-tracking` - Xem tracking giao hàng ⭐
11. **Reports** - `/staff/reports` - Báo cáo cá nhân (Sales, Commission, Forecast, Debt)

#### ❌ KHÔNG CÓ QUYỀN:

- **Dealerships** - `/dealerships` (Admin only)
- **Giá Bán Buôn** - `/wholesale-pricing` (Admin only)
- **Mục Tiêu** - `/sales-targets` (Manager, Admin only)
- **Công Nợ** - `/dealer-receivables` (Manager, Admin only)
- **Promotions** - `/promotions` (Admin only)
- **Inventory** - `/inventory` (Manager, Admin only)
- **Users & Permissions** - `/users` (Admin only)
- **Settings** - `/settings` (Manager, Admin only)
- **Staff Management** - `/manager/staff` (Manager only)
- **All Customers** - `/customers` hoặc `/manager/customers` (Chỉ thấy customers của mình)

---

## 🆕 8 TÍNH NĂNG MỚI - PHÂN QUYỀN

| # | Tính Năng | Admin | Manager | Staff | Route |
|---|-----------|-------|---------|-------|-------|
| 1 | **So Sánh Xe** | ✅ | ✅ | ✅ | `/compare-vehicles` |
| 2 | **Báo Giá** | ❌ | ✅ | ✅ | `/quotations` |
| 3 | **Hợp Đồng** | ✅ | ✅ | ✅ | `/contracts` |
| 4 | **Lịch Lái Thử** | ✅ | ✅ | ✅ | `/test-drive` |
| 5 | **Phản Hồi/Khiếu Nại** | ✅ | ✅ | ✅ | `/feedback` |
| 6 | **Giá Bán Buôn** | ✅ | ❌ | ❌ | `/wholesale-pricing` |
| 7 | **Mục Tiêu Bán Hàng** | ✅ | ✅ | ❌ | `/sales-targets` |
| 8A | **Công Nợ Đại Lý** | ✅ | ✅ | ❌ | `/dealer-receivables` |
| 8B | **Tracking Giao Hàng** | ✅ | ✅ | ✅ | `/delivery-tracking` |

---

## 📌 GHI CHÚ QUAN TRỌNG

### ⭐ Tính năng đặc biệt:
- **Báo Giá**: Chỉ Staff và Manager có quyền (Admin không cần tạo báo giá)
- **Giá Bán Buôn**: Chỉ Admin (quản lý giá bán buôn cho đại lý)
- **Mục Tiêu**: Manager và Admin (Staff không cần xem mục tiêu)
- **Công Nợ**: Manager và Admin (Staff không quản lý công nợ)
- **Dealerships**: Chỉ Admin (quản lý đại lý)
- **Promotions**: Chỉ Admin (quản lý khuyến mãi toàn hệ thống)
- **Users & Permissions**: Chỉ Admin (quản lý users)

### 🔐 Quyền truy cập đặc biệt:
- **Staff** chỉ thấy và quản lý:
  - Orders của chính mình
  - Customers của chính mình
  - Reports cá nhân (chỉ thấy data của mình)
  
- **Manager** có thể:
  - Approve/reject orders từ Staff
  - Xem tất cả customers trong dealership
  - Quản lý Staff
  - Xem reports của dealership

- **Admin** có toàn quyền:
  - Xem và quản lý tất cả
  - Quản lý đại lý, giá bán buôn, promotions
  - Quản lý users và permissions

---

## ✅ TỔNG KẾT

### Admin có: **18 tính năng**
### Manager có: **16 tính năng**
### Staff có: **11 tính năng**

Tất cả các tính năng đã được implement và phân quyền đúng theo yêu cầu!

