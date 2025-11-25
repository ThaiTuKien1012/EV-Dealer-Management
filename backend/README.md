# EV Dealer Management - Backend API

Backend REST API cho hệ thống quản lý đại lý xe điện, được xây dựng với Node.js, Express, và MongoDB.

## Tech Stack

- **Node.js** (>= 18)
- **Express.js** - Web framework
- **MongoDB** + **Mongoose** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **Joi** - Input validation
- **morgan** - HTTP logging
- **cors** - CORS support

## Cấu trúc Project

```
backend/
  src/
    config/
      db.js              # MongoDB connection
      env.js             # Environment configuration
    models/              # Mongoose schemas
      User.js
      Dealership.js
      VehicleModel.js
      VehicleVariant.js
      Customer.js
      Order.js
      Quotation.js
      Contract.js
      TestDrive.js
      Feedback.js
      Delivery.js
      Inventory.js
      SalesTarget.js
      Promotion.js
    middleware/
      auth.js            # JWT authentication
      roles.js           # Role-based access control
      errorHandler.js    # Global error handler
    controllers/         # Business logic
      authController.js
      userController.js
      dealershipController.js
      vehicleController.js
      customerController.js
      orderController.js
      quotationController.js
      contractController.js
      testDriveController.js
      feedbackController.js
      deliveryController.js
      inventoryController.js
      salesTargetController.js
      promotionController.js
      reportController.js
    routes/              # API routes
      authRoutes.js
      userRoutes.js
      dealershipRoutes.js
      vehicleRoutes.js
      customerRoutes.js
      orderRoutes.js
      quotationRoutes.js
      contractRoutes.js
      testDriveRoutes.js
      feedbackRoutes.js
      deliveryRoutes.js
      inventoryRoutes.js
      salesTargetRoutes.js
      promotionRoutes.js
      reportRoutes.js
    services/            # Business services
      inventoryService.js
    utils/
      response.js        # Response formatter
      constants.js       # Application constants
  server.js              # Entry point
  package.json
  .env                   # Environment variables (not in git)
```

## Cài đặt

### 1. Cài đặt dependencies

```bash
cd backend
npm install
```

### 2. Cấu hình Environment Variables

Tạo file `.env` từ `.env.example`:

```bash
cp .env.example .env
```

Chỉnh sửa `.env` với các giá trị phù hợp:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ev_dealer_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
```

### 3. Chạy MongoDB

Đảm bảo MongoDB đang chạy trên máy của bạn:

```bash
# Nếu dùng MongoDB local
mongod

# Hoặc sử dụng MongoDB Atlas (cloud)
# Cập nhật MONGODB_URI trong .env
```

### 4. Chạy server

```bash
# Development mode (với auto-reload)
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user hiện tại

### Users

- `GET /api/users` - Lấy danh sách users
- `GET /api/users/:id` - Lấy user theo ID
- `POST /api/users` - Tạo user mới (Admin only)
- `PATCH /api/users/:id` - Cập nhật user
- `DELETE /api/users/:id` - Xóa user (Admin only)

### Dealerships

- `GET /api/dealerships` - Lấy danh sách dealerships
- `GET /api/dealerships/:id` - Lấy dealership theo ID
- `POST /api/dealerships` - Tạo dealership mới (Admin only)
- `PATCH /api/dealerships/:id` - Cập nhật dealership

### Vehicles

- `GET /api/vehicles/models` - Lấy danh sách vehicle models
- `GET /api/vehicles/models/:id` - Lấy model theo ID
- `POST /api/vehicles/models` - Tạo model mới (Admin only)
- `PATCH /api/vehicles/models/:id` - Cập nhật model (Admin only)
- `GET /api/vehicles/variants` - Lấy danh sách variants
- `GET /api/vehicles/variants/:id` - Lấy variant theo ID
- `POST /api/vehicles/variants` - Tạo variant mới (Admin only)
- `PATCH /api/vehicles/variants/:id` - Cập nhật variant (Admin only)
- `POST /api/vehicles/compare` - So sánh variants

### Customers

- `GET /api/customers` - Lấy danh sách customers
- `GET /api/customers/:id` - Lấy customer theo ID
- `POST /api/customers` - Tạo customer mới
- `PATCH /api/customers/:id` - Cập nhật customer

### Orders

- `GET /api/orders` - Lấy danh sách orders
- `GET /api/orders/:id` - Lấy order theo ID
- `POST /api/orders` - Tạo order mới
- `PATCH /api/orders/:id` - Cập nhật order

### Quotations

- `GET /api/quotations` - Lấy danh sách quotations
- `GET /api/quotations/:id` - Lấy quotation theo ID
- `POST /api/quotations` - Tạo quotation mới
- `PATCH /api/quotations/:id` - Cập nhật quotation

### Contracts

- `GET /api/contracts` - Lấy danh sách contracts
- `GET /api/contracts/:id` - Lấy contract theo ID
- `POST /api/contracts` - Tạo contract mới
- `PATCH /api/contracts/:id` - Cập nhật contract

### Test Drives

- `GET /api/test-drives` - Lấy danh sách test drives
- `GET /api/test-drives/:id` - Lấy test drive theo ID
- `POST /api/test-drives` - Tạo test drive mới
- `PATCH /api/test-drives/:id` - Cập nhật test drive

### Feedback/Complaints

- `GET /api/feedback` - Lấy danh sách feedback
- `GET /api/feedback/:id` - Lấy feedback theo ID
- `POST /api/feedback` - Tạo feedback mới
- `PATCH /api/feedback/:id` - Cập nhật feedback

### Delivery Tracking

- `GET /api/deliveries` - Lấy danh sách deliveries
- `GET /api/deliveries/:id` - Lấy delivery theo ID
- `POST /api/deliveries` - Tạo delivery mới
- `PATCH /api/deliveries/:id` - Cập nhật delivery

### Inventory

- `GET /api/inventory` - Lấy inventory
- `PATCH /api/inventory/:id` - Cập nhật inventory (Admin only)

### Sales Targets

- `GET /api/sales-targets` - Lấy danh sách sales targets
- `GET /api/sales-targets/:id` - Lấy sales target theo ID
- `POST /api/sales-targets` - Tạo sales target mới
- `PATCH /api/sales-targets/:id` - Cập nhật sales target

### Promotions

- `GET /api/promotions` - Lấy danh sách promotions
- `GET /api/promotions/:id` - Lấy promotion theo ID
- `POST /api/promotions` - Tạo promotion mới (Admin only)
- `PATCH /api/promotions/:id` - Cập nhật promotion (Admin only)

### Reports

- `GET /api/reports/admin` - Admin reports (Admin only)
- `GET /api/reports/manager` - Manager reports (Manager/Admin only)
- `GET /api/reports/staff` - Staff reports

## Authentication

Hầu hết các endpoints yêu cầu authentication. Gửi JWT token trong header:

```
Authorization: Bearer <token>
```

Token được trả về khi đăng nhập thành công tại `/api/auth/login`.

## Phân quyền (RBAC)

Hệ thống có 3 roles:

- **ADMIN**: Quản lý toàn bộ hệ thống, không bị giới hạn dealership
- **MANAGER**: Chỉ xem/sửa dữ liệu thuộc dealership của mình
- **STAFF**: Chỉ xem/sửa dữ liệu do chính mình phụ trách

## Response Format

Tất cả API responses theo format chuẩn:

### Success Response

```json
{
  "data": { ... },
  "meta": { ... }  // Optional, for pagination
}
```

### Error Response

```json
{
  "error": {
    "message": "Error message",
    "details": ["Detail 1", "Detail 2"]
  }
}
```

## Business Logic

### Orders & Inventory

- Khi tạo order, hệ thống sẽ kiểm tra inventory và reserve stock
- Khi order được approve, stock sẽ được deduct
- Khi order bị cancel, reserved stock sẽ được release

### Test Drives

- Hệ thống kiểm tra không book trùng slot (cùng dealership + cùng giờ + cùng vehicle)

### Delivery

- Khi delivery status chuyển sang DELIVERED, order status cũng được cập nhật thành DELIVERED

## Development

### Tạo User Admin đầu tiên

Bạn có thể tạo user admin đầu tiên bằng cách chạy script hoặc sử dụng MongoDB shell:

```javascript
// Trong MongoDB shell hoặc script
const bcrypt = require('bcrypt');
const passwordHash = await bcrypt.hash('admin123', 10);
db.users.insertOne({
  name: 'Admin',
  email: 'admin@example.com',
  passwordHash: passwordHash,
  role: 'ADMIN',
  status: 'ACTIVE',
  createdAt: new Date(),
  updatedAt: new Date()
});
```

## License

ISC

