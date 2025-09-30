# 📚 Hướng dẫn MongoDB và cách hoạt động của Web

## 🔄 Cách hoạt động của Web với MongoDB

### 1. Kiến trúc tổng thể

```
Frontend (Vue.js) 
    ↓ HTTP Request
API Gateway (Port 3000)
    ↓ Proxy Request
User Service (Port 5001)
    ↓ Mongoose ODM
MongoDB Database
    ↓ Collections
MongoDB Compass (GUI)
```

### 2. Luồng xử lý đăng nhập

```
1. User nhập username/password → Frontend
2. Frontend gửi POST request → API Gateway (localhost:3000)
3. API Gateway proxy request → User Service (localhost:5001)
4. User Service:
   - Tìm user trong MongoDB collection "users"
   - So sánh password với bcrypt
   - Tạo JWT token
   - Trả về user info + token
5. API Gateway trả về response → Frontend
6. Frontend lưu token vào localStorage
7. Các request tiếp theo gửi kèm token trong header
```

### 3. Cấu trúc MongoDB Collections

#### Collection: `users`
```json
{
  "_id": ObjectId("..."),
  "username": "admin",
  "password": "$2b$10$...", // bcrypt hash
  "first_name": "Admin",
  "last_name": "System",
  "email": "admin@mobileshop.com",
  "phone": "0123456789",
  "avatar": "avatar.jpg",
  "active": true,
  "role_id": ObjectId("..."), // Reference to roles collection
  "createdAt": ISODate("..."),
  "updatedAt": ISODate("...")
}
```

#### Collection: `roles`
```json
{
  "_id": ObjectId("..."),
  "name": "admin",
  "description": "Quản trị viên hệ thống",
  "createdAt": ISODate("..."),
  "updatedAt": ISODate("...")
}
```

#### Collection: `categories`
```json
{
  "_id": ObjectId("..."),
  "name": "iPhone",
  "code_name": "iphone",
  "description": "Điện thoại iPhone của Apple",
  "images": ["iphone1.jpg", "iphone2.jpg"],
  "is_active": true,
  "createdAt": ISODate("..."),
  "updatedAt": ISODate("...")
}
```

## 🛠️ Hướng dẫn sử dụng MongoDB Compass

### 1. Kết nối MongoDB

1. **Mở MongoDB Compass**
2. **Nhập Connection String**: `mongodb://localhost:27017`
3. **Click "Connect"**

### 2. Tạo Database

1. **Click "Create Database"**
2. **Database Name**: `mobile_shop_db`
3. **Collection Name**: `users`
4. **Click "Create Database"**

### 3. Tạo Collections thủ công

#### Tạo collection `roles`:
1. Click vào database `mobile_shop_db`
2. Click "Create Collection"
3. Collection Name: `roles`
4. Click "Create Collection"

#### Tạo collection `categories`:
1. Click "Create Collection"
2. Collection Name: `categories`
3. Click "Create Collection"

#### Tạo collection `colors`:
1. Click "Create Collection"
2. Collection Name: `colors`
3. Click "Create Collection"

#### Tạo collection `storagecapacities`:
1. Click "Create Collection"
2. Collection Name: `storagecapacities`
3. Click "Create Collection"

#### Tạo collection `orderstatuses`:
1. Click "Create Collection"
2. Collection Name: `orderstatuses`
3. Click "Create Collection"

### 4. Insert dữ liệu mẫu

#### Insert vào collection `roles`:
1. Click vào collection `roles`
2. Click "ADD DATA" → "Insert Document"
3. Paste JSON sau:

```json
[
  {
    "name": "admin",
    "description": "Quản trị viên hệ thống",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "manager",
    "description": "Quản lý cửa hàng",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "staff",
    "description": "Nhân viên bán hàng",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "customer",
    "description": "Khách hàng",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Insert vào collection `categories`:
```json
[
  {
    "name": "iPhone",
    "code_name": "iphone",
    "description": "Điện thoại iPhone của Apple",
    "images": [],
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "Samsung Galaxy",
    "code_name": "samsung-galaxy",
    "description": "Điện thoại Samsung Galaxy",
    "images": [],
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "Xiaomi",
    "code_name": "xiaomi",
    "description": "Điện thoại Xiaomi",
    "images": [],
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Insert vào collection `colors`:
```json
[
  {
    "name": "Đen",
    "code_name": "black",
    "color_code": "#000000",
    "description": "Màu đen",
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "Trắng",
    "code_name": "white",
    "color_code": "#FFFFFF",
    "description": "Màu trắng",
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "Vàng",
    "code_name": "gold",
    "color_code": "#FFD700",
    "description": "Màu vàng",
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Insert vào collection `storagecapacities`:
```json
[
  {
    "name": "64GB",
    "code_name": "64gb",
    "capacity_gb": 64,
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "128GB",
    "code_name": "128gb",
    "capacity_gb": 128,
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "name": "256GB",
    "code_name": "256gb",
    "capacity_gb": 256,
    "is_active": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Insert vào collection `orderstatuses`:
```json
[
  {
    "code_name": "pending",
    "name": "Chờ xử lý",
    "description": "Đơn hàng đang chờ xử lý",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "code_name": "confirmed",
    "name": "Đã xác nhận",
    "description": "Đơn hàng đã được xác nhận",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "code_name": "processing",
    "name": "Đang xử lý",
    "description": "Đơn hàng đang được chuẩn bị",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "code_name": "shipped",
    "name": "Đã gửi hàng",
    "description": "Đơn hàng đã được gửi đi",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "code_name": "delivered",
    "name": "Đã giao hàng",
    "description": "Đơn hàng đã được giao thành công",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "code_name": "cancelled",
    "name": "Đã hủy",
    "description": "Đơn hàng đã bị hủy",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "code_name": "returned",
    "name": "Đã trả hàng",
    "description": "Đơn hàng đã được trả lại",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### 5. Tạo user admin mặc định

#### Insert vào collection `users`:
1. Click vào collection `users`
2. Click "ADD DATA" → "Insert Document"
3. Paste JSON sau (thay thế `role_id` bằng ObjectId của role admin):

```json
{
  "username": "admin",
  "password": "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi",
  "first_name": "Admin",
  "last_name": "System",
  "email": "admin@mobileshop.com",
  "phone": "0123456789",
  "avatar": "",
  "active": true,
  "role_id": ObjectId("PASTE_ADMIN_ROLE_ID_HERE"),
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Lưu ý**: 
- Mật khẩu mặc định là: `password`
- Bạn cần copy ObjectId của role admin từ collection `roles` và paste vào `role_id`

## 🚀 Cách chạy hệ thống

### 1. Khởi động MongoDB
```bash
# Windows (nếu cài qua installer)
# MongoDB service sẽ tự động khởi động

# Hoặc chạy thủ công
mongod --dbpath "C:\data\db"
```

### 2. Chạy User Service
```bash
cd Backend/user-service
npm install
npm run dev
```

### 3. Chạy API Gateway
```bash
cd Backend/api-gateway
npm install
npm run dev
```

### 4. Chạy Frontend
```bash
cd Frontend
npm install
npm run serve
```

## 🔍 Kiểm tra hoạt động

### 1. Kiểm tra MongoDB
- Mở MongoDB Compass
- Kết nối với `mongodb://localhost:27017`
- Xem database `mobile_shop_db` và các collections

### 2. Kiểm tra User Service
- Mở browser: `http://localhost:5001/health`
- Kết quả mong đợi:
```json
{
  "success": true,
  "message": "User Service is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "user-service",
  "version": "1.0.0"
}
```

### 3. Kiểm tra API Gateway
- Mở browser: `http://localhost:3000/health`
- Kết quả mong đợi:
```json
{
  "success": true,
  "message": "API Gateway is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "service": "api-gateway",
  "version": "1.0.0",
  "port": 3000
}
```

### 4. Test đăng nhập
- Mở browser: `http://localhost:8080`
- Đăng nhập với:
  - Username: `admin`
  - Password: `password`

## 🐛 Troubleshooting

### Lỗi kết nối MongoDB
```bash
# Kiểm tra MongoDB đang chạy
mongosh --eval "db.adminCommand('ismaster')"

# Kiểm tra port
netstat -an | grep 27017
```

### Lỗi module không tìm thấy
```bash
# Cài đặt dependencies
cd Backend/user-service
npm install

# Hoặc cài đặt mongoose riêng
npm install mongoose
```

### Lỗi JWT
- Đảm bảo `JWT_SECRET` giống nhau trong tất cả services
- Kiểm tra file `.env` có tồn tại và đúng format




