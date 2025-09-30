# Mobile Shop Backend - Microservices Architecture

Hệ thống backend cho cửa hàng điện thoại sử dụng kiến trúc microservices với MongoDB và Node.js.

## 🏗️ Kiến trúc hệ thống

```
┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API Gateway   │
│   (Vue.js)      │◄──►│   (Port 3000)   │
└─────────────────┘    └─────────────────┘
                                │
                    ┌───────────┼───────────┐
                    │           │           │
            ┌───────▼──┐  ┌─────▼─────┐  ┌──▼────────┐
            │   User   │  │  Product  │  │   Order   │
            │ Service  │  │  Service  │  │  Service  │
            │(Port 5001)│  │(Port 5002)│  │(Port 5003)│
            └──────────┘  └───────────┘  └───────────┘
                    │           │           │
            ┌───────▼──┐  ┌─────▼─────┐  ┌──▼────────┐
            │ Location │  │Promotion  │  │  Review   │
            │ Service  │  │  Service  │  │  Service  │
            │(Port 5004)│  │(Port 5005)│  │(Port 5006)│
            └──────────┘  └───────────┘  └───────────┘
                    │           │           │
            ┌───────▼──┐  ┌─────▼─────┐
            │  Search  │  │  Chatbot  │
            │ Service  │  │  Service  │
            │(Port 5007)│  │(Port 5008)│
            └──────────┘  └───────────┘
                    │
            ┌───────▼──┐
            │ MongoDB  │
            │ Database │
            └──────────┘
```

## 📋 Yêu cầu hệ thống

- Node.js >= 16.0.0
- MongoDB >= 4.4
- npm hoặc yarn

## 🚀 Cài đặt và chạy

### 1. Cài đặt MongoDB

#### Windows:
1. Tải MongoDB Community Server từ [mongodb.com](https://www.mongodb.com/try/download/community)
2. Cài đặt và khởi động MongoDB service
3. Sử dụng MongoDB Compass để quản lý database

#### macOS:
```bash
brew install mongodb-community
brew services start mongodb-community
```

#### Ubuntu:
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### 2. Cài đặt dependencies

```bash
# Cài đặt dependencies cho tất cả services
cd Backend
npm install

# Hoặc cài đặt từng service riêng lẻ
cd Backend/user-service
npm install

cd Backend/api-gateway
npm install
```

### 3. Cấu hình môi trường

Tạo file `.env` cho mỗi service dựa trên file `config.env.example`:

```bash
# User Service
cp Backend/user-service/config.env.example Backend/user-service/.env

# API Gateway
cp Backend/api-gateway/config.env.example Backend/api-gateway/.env
```

Cập nhật các giá trị trong file `.env`:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/mobile_shop_db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h

# Server Configuration
PORT=5001
NODE_ENV=development
```

### 4. Seed dữ liệu mẫu

```bash
cd Backend/user-service
node scripts/seedData.js
```

### 5. Chạy các services

#### Cách 1: Chạy từng service riêng lẻ

```bash
# Terminal 1 - User Service
cd Backend/user-service
npm run dev

# Terminal 2 - API Gateway
cd Backend/api-gateway
npm run dev

# Terminal 3 - Frontend
cd Frontend
npm run serve
```

#### Cách 2: Sử dụng PM2 (khuyến nghị)

```bash
# Cài đặt PM2
npm install -g pm2

# Chạy tất cả services
pm2 start ecosystem.config.js

# Xem logs
pm2 logs

# Dừng tất cả services
pm2 stop all
```

## 📚 API Documentation

### User Service (Port 5001)

#### Authentication
- `POST /api/users/login` - Đăng nhập
- `POST /api/users/register` - Đăng ký
- `GET /api/users/profile` - Lấy thông tin profile
- `PUT /api/users/profile` - Cập nhật profile
- `PUT /api/users/change-password` - Đổi mật khẩu

#### Admin Routes
- `GET /api/users/users` - Lấy danh sách users
- `GET /api/users/users/:id` - Lấy thông tin user theo ID
- `PUT /api/users/users/:id` - Cập nhật user
- `DELETE /api/users/users/:id` - Xóa user

### API Gateway (Port 3000)

Tất cả API calls từ frontend sẽ đi qua API Gateway:

- `http://localhost:3000/api/users/*` → User Service
- `http://localhost:3000/api/products/*` → Product Service
- `http://localhost:3000/api/orders/*` → Order Service
- `http://localhost:3000/api/locations/*` → Location Service
- `http://localhost:3000/api/promotions/*` → Promotion Service
- `http://localhost:3000/api/reviews/*` → Review Service
- `http://localhost:3000/api/search/*` → Search Service
- `http://localhost:3000/api/chatbot/*` → Chatbot Service

## 🔧 Development

### Cấu trúc thư mục

```
Backend/
├── api-gateway/           # API Gateway service
│   ├── middleware/        # Auth middleware
│   ├── routes/           # Proxy routes
│   └── server.js         # Main server file
├── user-service/         # User management service
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Auth middleware
│   ├── models/          # Data models
│   ├── routes/          # API routes
│   ├── scripts/         # Database scripts
│   └── server.js        # Main server file
├── database/            # Database schemas
│   └── mongodb-schema.js # MongoDB schemas
└── README.md           # This file
```

### Database Schema

Hệ thống sử dụng MongoDB với các collections chính:

- `users` - Thông tin người dùng
- `roles` - Vai trò người dùng
- `categories` - Danh mục sản phẩm
- `products` - Sản phẩm điện thoại
- `colors` - Màu sắc
- `storagecapacities` - Dung lượng lưu trữ
- `orders` - Đơn hàng
- `reviews` - Đánh giá
- `promotions` - Khuyến mãi

### Authentication Flow

1. User đăng nhập qua `/api/users/login`
2. Server trả về JWT token
3. Frontend lưu token vào localStorage
4. Mỗi request tiếp theo gửi kèm token trong header `Authorization: Bearer <token>`
5. API Gateway xác thực token và forward request đến service tương ứng

## 🐛 Troubleshooting

### Lỗi kết nối MongoDB
```bash
# Kiểm tra MongoDB đang chạy
mongosh --eval "db.adminCommand('ismaster')"

# Kiểm tra port MongoDB
netstat -an | grep 27017
```

### Lỗi CORS
Đảm bảo `FRONTEND_URL` trong file `.env` của API Gateway đúng với URL frontend.

### Lỗi JWT
Đảm bảo `JWT_SECRET` giống nhau trong tất cả services.

## 📝 Logs

Logs được ghi vào console. Trong production, nên sử dụng PM2 hoặc Docker để quản lý logs.

```bash
# Xem logs với PM2
pm2 logs user-service
pm2 logs api-gateway
```

## 🔒 Security

- Tất cả passwords được hash bằng bcrypt
- JWT tokens có thời hạn 24h
- Rate limiting được áp dụng
- CORS được cấu hình đúng
- Helmet.js được sử dụng để bảo mật headers

## 📞 Support

Nếu gặp vấn đề, vui lòng tạo issue hoặc liên hệ team phát triển.
