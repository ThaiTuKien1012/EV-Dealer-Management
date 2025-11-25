# 📋 CODE REVIEW & REFACTORING PLAN

## 🔍 VẤN ĐỀ ĐÃ PHÁT HIỆN

### 1. **Mock Data Duplication** ❌
- **Vấn đề**: Mock data được định nghĩa ở nhiều nơi:
  - `src/data/mockData.js` (centralized) ✅
  - `src/data/dataService.js` (import từ mockData) ✅
  - Nhưng nhiều pages tự định nghĩa mock data riêng ❌
  
- **Files bị ảnh hưởng**:
  - `src/pages/admin/OrderPageAdmin.jsx`
  - `src/pages/manager/OrderPageManager.jsx`
  - `src/pages/staff/OrderPageStaff.jsx`
  - `src/pages/admin/CustomerPageAdmin.jsx`
  - `src/pages/manager/CustomerPageManager.jsx`
  - `src/pages/staff/MyCustomersPage.jsx`
  - `src/pages/admin/VehiclePageAdmin.jsx`
  - `src/pages/staff/VehiclePageStaff.jsx`
  - `src/pages/QuotationPage.jsx`
  - `src/pages/ContractPage.jsx`
  - `src/pages/TestDriveBookingPage.jsx`

### 2. **User ID & Dealership Mapping** ❌
- **Vấn đề**: 
  - AuthContext tạo random userId (1-100) nhưng mockStaff có id 101-105
  - AuthContext không gán dealership cho user
  - dataService cần dealership nhưng không có cách lấy từ currentUser
  
- **Đã fix**: ✅
  - AuthContext đã được update để map với mockStaff/mockManagers
  - Thêm dealership vào user object

### 3. **Data Service không được sử dụng đầy đủ** ❌
- **Vấn đề**: 
  - `dataService.js` đã có sẵn với role-based filtering
  - Nhưng nhiều pages không sử dụng nó, tự filter data
  
- **Giải pháp**: Refactor tất cả pages để sử dụng dataService

### 4. **Cấu trúc dữ liệu không nhất quán** ⚠️
- **Vấn đề**: 
  - Một số pages dùng `mockVehicles` trực tiếp
  - Một số dùng `dataService.getVehicles()`
  - Cần standardize

### 5. **Role-based Filtering không đầy đủ** ⚠️
- **Vấn đề**: 
  - Staff có thể thấy data của staff khác
  - Manager có thể thấy data của dealership khác
  - Cần đảm bảo filtering đúng theo business rules

---

## ✅ ĐÃ FIX

1. ✅ **AuthContext**: 
   - Map email với mockStaff/mockManagers
   - Gán dealership cho user
   - Consistent userId mapping

2. ✅ **mockData.js**: 
   - Thêm mockManagers
   - Thêm mockUsers (combined)

3. ✅ **dataService.js**: 
   - Thêm getUserById()
   - Fix getUserDealership() để support Manager

---

## 🔧 CẦN FIX

### Priority 1: Refactor Order Pages
- [ ] `OrderPageAdmin.jsx` - Sử dụng `getOrders('Admin', userId)`
- [ ] `OrderPageManager.jsx` - Sử dụng `getOrders('Manager', userId, dealership)`
- [ ] `OrderPageStaff.jsx` - Sử dụng `getOrders('Staff', userId)`

### Priority 2: Refactor Customer Pages
- [ ] `CustomerPageAdmin.jsx` - Sử dụng `getCustomers('Admin', userId)`
- [ ] `CustomerPageManager.jsx` - Sử dụng `getCustomers('Manager', userId, dealership)`
- [ ] `MyCustomersPage.jsx` - Sử dụng `getCustomers('Staff', userId)`

### Priority 3: Refactor Vehicle Pages
- [ ] `VehiclePageAdmin.jsx` - Sử dụng `getVehicles('Admin')`
- [ ] `VehiclePageStaff.jsx` - Sử dụng `getVehicles('Staff')`

### Priority 4: Refactor New Feature Pages
- [ ] `QuotationPage.jsx` - Centralize mock data
- [ ] `ContractPage.jsx` - Centralize mock data
- [ ] `TestDriveBookingPage.jsx` - Centralize mock data

---

## 📝 QUY TẮC REFACTORING

1. **Luôn sử dụng dataService** thay vì tự định nghĩa mock data
2. **Sử dụng currentUser từ AuthContext** để lấy role, userId, dealership
3. **Áp dụng business rules** từ `businessRules.js`
4. **Đảm bảo role-based filtering** đúng theo yêu cầu
5. **Test với cả 3 roles** sau mỗi thay đổi

---

## 🎯 KẾT QUẢ MONG ĐỢI

- ✅ Tất cả pages sử dụng centralized mock data
- ✅ Role-based filtering hoạt động đúng 100%
- ✅ Staff chỉ thấy data của mình
- ✅ Manager chỉ thấy data của dealership
- ✅ Admin thấy tất cả
- ✅ Code dễ maintain và extend

