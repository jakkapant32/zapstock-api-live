# 🚀 ZapStock - ระบบจัดการสินค้าครบวงจร

ระบบจัดการสินค้าที่รองรับทั้งสินค้าทั่วไปและสินค้าของสด พร้อมระบบติดตามวันหมดอายุ การจัดการคุณภาพ และการแจ้งเตือนอัตโนมัติ

## ✨ คุณสมบัติหลัก

### 🔐 ระบบ Authentication และ User Management
- ระบบสมัครสมาชิกและเข้าสู่ระบบ
- จัดการบทบาทผู้ใช้ (Admin, User, Employee)
- ระบบ Session Management
- บันทึกกิจกรรมผู้ใช้ (Activity Logs)

### 📦 ระบบจัดการสินค้าทั่วไป
- จัดการหมวดหมู่สินค้า
- จัดการข้อมูลสินค้า (SKU, Barcode, ราคา, สต็อก)
- ระบบซัพพลายเออร์
- ติดตามการเคลื่อนไหวสต็อก

### 🥬 ระบบจัดการสินค้าของสด (Fresh Food)
- จัดการหมวดหมู่สินค้าของสด
- ระบบล็อตสินค้า (Lot Management)
- ติดตามวันหมดอายุ
- ระบบตรวจสอบคุณภาพ
- บันทึกอุณหภูมิและความชื้น
- จัดการของเสียและเสียหาย

### 📊 ระบบรายงานและ Dashboard
- สถิติภาพรวม
- รายงานสินค้าที่ใกล้หมดอายุ
- ติดตามการเคลื่อนไหวสต็อก
- ระบบแจ้งเตือนอัตโนมัติ

## 🗄️ โครงสร้างฐานข้อมูล

### ตารางหลัก
- `users` - ข้อมูลผู้ใช้
- `user_profiles` - โปรไฟล์ผู้ใช้
- `sessions` - จัดการ session
- `activity_logs` - บันทึกกิจกรรม

### ตารางสินค้า
- `categories` - หมวดหมู่สินค้าทั่วไป
- `products` - สินค้าทั่วไป
- `suppliers` - ซัพพลายเออร์
- `transactions` - ธุรกรรมการเคลื่อนไหวสต็อก

### ตารางสินค้าของสด
- `fresh_categories` - หมวดหมู่สินค้าของสด
- `fresh_products` - สินค้าของสด
- `product_lots` - ล็อตสินค้า
- `fresh_stock_transactions` - ธุรกรรมสินค้าของสด
- `quality_checks` - การตรวจสอบคุณภาพ
- `expiry_alerts` - การแจ้งเตือนวันหมดอายุ
- `waste_management` - จัดการของเสีย
- `temperature_logs` - บันทึกอุณหภูมิ

### ตารางระบบ
- `system_settings` - การตั้งค่าระบบ
- `notifications` - การแจ้งเตือน
- `reports` - รายงาน

## 🚀 การติดตั้ง

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. ตั้งค่าสภาพแวดล้อม
สร้างไฟล์ `.env` ในโฟลเดอร์หลัก:
```env
DATABASE_URL=postgresql://username:password@host:port/database
PORT=3000
NODE_ENV=development
```

### 3. สร้างฐานข้อมูล
```bash
# รัน migration หลัก
node migrations/create_complete_schema.js

# หรือรันทีละตัว (ไม่แนะนำ)
node migrations/create_tables.js
node migrations/create_auth_tables.js
node migrations/add_price_column.js
node migrations/add_image_url_column.js
```

### 4. เริ่มต้นเซิร์ฟเวอร์
```bash
npm start
# หรือ
node src/server.js
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - สมัครสมาชิก
- `POST /api/auth/login` - เข้าสู่ระบบ
- `POST /api/auth/logout` - ออกจากระบบ
- `GET /api/auth/verify` - ตรวจสอบ token

### Products (สินค้าทั่วไป)
- `GET /api/products` - ดึงข้อมูลสินค้าทั้งหมด
- `GET /api/products/:id` - ดึงข้อมูลสินค้าตาม ID
- `POST /api/products` - เพิ่มสินค้าใหม่
- `PUT /api/products/:id` - อัปเดตสินค้า
- `DELETE /api/products/:id` - ลบสินค้า

### Fresh Products (สินค้าของสด)
- `GET /api/fresh-products` - ดึงข้อมูลสินค้าของสดทั้งหมด
- `GET /api/fresh-products/:id` - ดึงข้อมูลสินค้าของสดตาม ID
- `POST /api/fresh-products` - เพิ่มสินค้าของสดใหม่
- `PUT /api/fresh-products/:id` - อัปเดตสินค้าของสด
- `DELETE /api/fresh-products/:id` - ลบสินค้าของสด

### Fresh Products Categories
- `GET /api/fresh-products/categories` - ดึงข้อมูลหมวดหมู่สินค้าของสด
- `POST /api/fresh-products/categories` - เพิ่มหมวดหมู่สินค้าของสดใหม่

### Product Lots
- `GET /api/fresh-products/:id/lots` - ดึงข้อมูลล็อตสินค้า
- `POST /api/fresh-products/:id/lots` - เพิ่มล็อตสินค้าใหม่

### Stock Transactions
- `POST /api/fresh-products/:id/transactions` - บันทึกการเคลื่อนไหวสต็อก

### Expiry Alerts
- `GET /api/fresh-products/expiring` - ดึงข้อมูลสินค้าที่ใกล้หมดอายุ
- `GET /api/fresh-products/expiring/:days` - ดึงข้อมูลสินค้าที่หมดอายุในจำนวนวันที่ระบุ

### Quality Checks
- `POST /api/fresh-products/:id/quality-check` - บันทึกการตรวจสอบคุณภาพ

### Temperature Logs
- `POST /api/fresh-products/temperature-log` - บันทึกการตรวจสอบอุณหภูมิ
- `GET /api/fresh-products/temperature-logs` - ดึงข้อมูลการตรวจสอบอุณหภูมิ

### Categories
- `GET /api/categories` - ดึงข้อมูลหมวดหมู่ทั้งหมด
- `POST /api/categories` - เพิ่มหมวดหมู่ใหม่
- `PUT /api/categories/:id` - อัปเดตหมวดหมู่
- `DELETE /api/categories/:id` - ลบหมวดหมู่

### Suppliers
- `GET /api/suppliers` - ดึงข้อมูล suppliers ทั้งหมด
- `GET /api/suppliers/:id` - ดึงข้อมูล supplier ตาม ID
- `POST /api/suppliers` - เพิ่ม supplier ใหม่
- `PUT /api/suppliers/:id` - อัปเดต supplier
- `DELETE /api/suppliers/:id` - ลบ supplier
- `GET /api/suppliers/:id/products` - ดึงข้อมูลสินค้าของ supplier
- `GET /api/suppliers/:id/transactions` - ดึงข้อมูลธุรกรรมของ supplier
- `GET /api/suppliers/status/active` - ดึงข้อมูล suppliers ที่ใช้งานอยู่
- `PUT /api/suppliers/:id/status` - อัปเดตสถานะของ supplier
- `GET /api/suppliers/search/:query` - ค้นหา suppliers

### Transactions
- `POST /api/transactions` - บันทึกธุรกรรม
- `GET /api/transactions` - ดึงรายงานธุรกรรม

### Dashboard
- `GET /api/dashboard/stats` - สถิติภาพรวม
- `GET /api/dashboard/overview` - ภาพรวม dashboard

### Profile
- `GET /api/profile` - ดึงข้อมูลโปรไฟล์
- `PUT /api/profile` - อัปเดตโปรไฟล์

### Uploads
- `POST /api/upload` - อัปโหลดไฟล์
- `GET /api/uploads/:filename` - ดึงไฟล์ที่อัปโหลด

## 🔧 การใช้งาน

### 1. สร้างฐานข้อมูลใหม่
```bash
# ใช้ migration หลัก (แนะนำ)
node migrations/create_complete_schema.js
```

### 2. เพิ่มข้อมูลเริ่มต้น
ระบบจะสร้างข้อมูลเริ่มต้นให้อัตโนมัติ:
- ผู้ใช้ Admin: `admin` / `admin123`
- หมวดหมู่สินค้าทั่วไป 11 หมวด
- หมวดหมู่สินค้าของสด 11 หมวด
- การตั้งค่าระบบพื้นฐาน

### 3. ทดสอบ API
```bash
# ทดสอบการเชื่อมต่อ
curl http://localhost:3000/api/dashboard/stats

# ทดสอบการเข้าสู่ระบบ
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

## 📱 การใช้งานกับ Frontend

### React Native App
```javascript
// ตัวอย่างการเรียก API
const response = await fetch('http://your-api-url/api/fresh-products');
const freshProducts = await response.json();
```

### PHP Website
```php
// ตัวอย่างการเรียก API
$response = file_get_contents('http://your-api-url/api/fresh-products');
$freshProducts = json_decode($response, true);
```

## 🚨 ระบบแจ้งเตือน

### สินค้าต่ำกว่าขั้นต่ำ
- ระบบจะแจ้งเตือนเมื่อสินค้าต่ำกว่าจำนวนขั้นต่ำที่กำหนด

### วันหมดอายุ
- แจ้งเตือนสินค้าที่ใกล้หมดอายุ (7 วันล่วงหน้า)
- แจ้งเตือนสินค้าที่หมดอายุแล้ว

### อุณหภูมิ
- แจ้งเตือนเมื่ออุณหภูมิเกินขอบเขตที่กำหนด
- บันทึกอุณหภูมิและความชื้นอัตโนมัติ

## 📊 รายงานและสถิติ

### Dashboard
- จำนวนสินค้าทั้งหมด (ทั่วไป + ของสด)
- จำนวนหมวดหมู่
- จำนวน suppliers
- จำนวนธุรกรรม
- สินค้าที่ใกล้หมดอายุ

### Views
- `product_stats` - สถิติสินค้าทั่วไป
- `fresh_product_stats` - สถิติสินค้าของสด
- `expiring_products` - สินค้าที่ใกล้หมดอายุ

## 🔒 ความปลอดภัย

- การเข้ารหัสรหัสผ่านด้วย bcrypt
- ระบบ Session Management
- การตรวจสอบสิทธิ์การเข้าถึง
- การบันทึกกิจกรรมผู้ใช้
- Rate Limiting

## 🚀 การ Deploy

### Render.com
1. สร้าง PostgreSQL database
2. ตั้งค่า environment variables
3. Deploy code
4. รัน migration

### Local Development
1. ติดตั้ง PostgreSQL
2. สร้างฐานข้อมูล
3. รัน migration
4. เริ่มต้นเซิร์ฟเวอร์

## 📝 หมายเหตุ

- ระบบรองรับ PostgreSQL เท่านั้น
- ต้องมี Node.js 14+ และ npm
- ใช้ UUID สำหรับ Primary Keys
- รองรับ Timezone และ Timestamps
- มีระบบ Indexes เพื่อเพิ่มประสิทธิภาพ

## 🤝 การสนับสนุน

หากมีปัญหาหรือคำถาม กรุณาติดต่อทีมพัฒนา

---

**ZapStock** - ระบบจัดการสินค้าครบวงจรสำหรับธุรกิจสมัยใหม่ 🚀




