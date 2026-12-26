# 🚀 ZapStock Backend Setup Guide

## 📋 **สิ่งที่ต้องทำก่อนเริ่มต้น:**

### 1. **สร้างไฟล์ .env**
สร้างไฟล์ `.env` ในโฟลเดอร์หลักด้วยข้อมูลต่อไปนี้:

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=zapstock_jwt_secret_key_2024
JWT_EXPIRES_IN=24h

# Security Configuration
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

### 2. **ติดตั้ง Dependencies**
```bash
npm install
```

### 3. **สร้างฐานข้อมูล**
```bash
# รัน migration หลัก
node migrations/create_complete_schema.js
```

### 4. **เริ่มต้นเซิร์ฟเวอร์**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## 🔧 **การแก้ไขที่เสร็จแล้ว:**

✅ **แก้ไข Database URL ให้ตรงกัน**
✅ **ลบไฟล์ server.js ที่ซ้ำ**
✅ **อัปเดต package.json ให้ใช้ src/server.js**
✅ **อัปเดต src/server.js ให้ใช้ config.js**

## 📡 **API Endpoints ที่พร้อมใช้งาน:**

- `GET /api/test` - ทดสอบการเชื่อมต่อ
- `GET /api/dashboard/stats` - สถิติภาพรวม
- `POST /api/auth/login` - เข้าสู่ระบบ
- `GET /api/products` - ข้อมูลสินค้า
- `GET /api/fresh-products` - ข้อมูลสินค้าของสด
- `GET /api/suppliers` - ข้อมูล suppliers

## 🧪 **ทดสอบระบบ:**

```bash
# ทดสอบการเชื่อมต่อ
curl http://localhost:3000/api/test

# ทดสอบระบบรวม
node test_complete_system.js
```

## 🌐 **Frontend Configuration:**

Frontend สามารถเชื่อมต่อกับ Backend ได้ที่:
- **Local Development**: `http://localhost:3000`
- **Mobile Development**: `http://10.0.2.2:3000` (Android Emulator)
- **LAN Development**: `http://192.168.x.x:3000`

---

**ZapStock Backend พร้อมใช้งาน! 🚀**




