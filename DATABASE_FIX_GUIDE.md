# 🔧 แก้ไข Database Connection Issue

## ❌ **ปัญหาที่พบ:**
```json
{
  "database": "disconnected",
  "message": "Database temporarily unavailable"
}
```

## 🔍 **สาเหตุที่เป็นไปได้:**

### **1. PostgreSQL Service ไม่ทำงาน:**
- Service อาจหยุดทำงาน
- Connection pool เต็ม
- Network timeout

### **2. Environment Variables:**
- `DATABASE_URL` ไม่ถูกต้อง
- Connection string ผิด
- SSL configuration ผิด

### **3. Render.com Issues:**
- PostgreSQL service down
- Network connectivity issues
- Resource limits

## 🛠️ **วิธีแก้ไข:**

### **1. ตรวจสอบ Render Dashboard:**

#### **PostgreSQL Service:**
1. ไปที่ Render Dashboard
2. ดู PostgreSQL service status
3. ตรวจสอบว่าเป็น "Live" หรือไม่
4. ดู logs สำหรับ errors

#### **Backend Service:**
1. ไปที่ Backend service
2. ดู Environment variables
3. ตรวจสอบ `DATABASE_URL`
4. ดู logs สำหรับ database errors

### **2. ตรวจสอบ Environment Variables:**

#### **ต้องมี:**
```env
DATABASE_URL=postgresql://zapstock_user:password@host:port/database
JWT_SECRET=your-secret-key
NODE_ENV=production
PORT=3000
```

#### **ตรวจสอบ DATABASE_URL:**
```bash
# Format ที่ถูกต้อง
postgresql://username:password@host:port/database?sslmode=require
```

### **3. Restart Services:**

#### **PostgreSQL Service:**
1. ไปที่ PostgreSQL service
2. คลิก "Restart"
3. รอให้ service กลับมาทำงาน

#### **Backend Service:**
1. ไปที่ Backend service
2. คลิก "Manual Deploy"
3. รอให้ deploy เสร็จ

### **4. ตรวจสอบ Database Connection:**

#### **ทดสอบ Connection:**
```bash
# ใช้ psql
psql $DATABASE_URL -c "SELECT 1;"

# หรือใช้ curl
curl -X GET "https://zapstock-backend.onrender.com/api/test"
```

### **5. Debug Database Issues:**

#### **ดู Backend Logs:**
1. ไปที่ Backend service
2. คลิก "Logs" tab
3. หา database connection errors
4. ดู error messages

#### **Common Errors:**
- `Connection terminated unexpectedly`
- `Connection timeout`
- `SSL connection error`
- `Authentication failed`

### **6. แก้ไข Connection Pool:**

#### **อัปเดต db.js:**
```javascript
const pool = new Pool({
  connectionString: config.database.url,
  ssl: {
    rejectUnauthorized: false
  },
  connectionTimeoutMillis: 30000,
  idleTimeoutMillis: 30000,
  max: 10, // ลดจำนวน connections
  min: 0,
  acquireTimeoutMillis: 30000,
  createTimeoutMillis: 30000,
  destroyTimeoutMillis: 5000,
  idleTimeoutMillis: 30000,
  reapIntervalMillis: 1000,
  createRetryIntervalMillis: 200
});
```

### **7. เพิ่ม Database Health Check:**

#### **สร้าง endpoint ใหม่:**
```javascript
// ใน server.js
app.get('/api/db-health', async (req, res) => {
  try {
    const result = await db.query('SELECT NOW() as current_time');
    res.json({
      success: true,
      database: 'connected',
      timestamp: result.rows[0].current_time
    });
  } catch (error) {
    res.json({
      success: false,
      database: 'disconnected',
      error: error.message
    });
  }
});
```

## 🚀 **ขั้นตอนการแก้ไข:**

### **1. Immediate Actions:**
1. ตรวจสอบ PostgreSQL service status
2. Restart PostgreSQL service
3. Restart Backend service
4. ตรวจสอบ Environment variables

### **2. Debugging:**
1. ดู Backend logs
2. ทดสอบ database connection
3. ตรวจสอบ network connectivity

### **3. Testing:**
1. ทดสอบ `/api/db-health` endpoint
2. ทดสอบ `/api/auth/login` endpoint
3. ตรวจสอบ database connection status

## ✅ **การทดสอบ:**

### **1. Health Check:**
```bash
curl https://zapstock-backend.onrender.com/api/health
```

### **2. Database Health:**
```bash
curl https://zapstock-backend.onrender.com/api/db-health
```

### **3. Login Test:**
```bash
curl -X POST https://zapstock-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"test"}'
```

## 🎯 **ผลลัพธ์ที่คาดหวัง:**

หลังจากแก้ไขแล้ว:
- ✅ Database connection สำเร็จ
- ✅ API endpoints ทำงานได้
- ✅ Login ทำงานได้
- ✅ Frontend เชื่อมต่อได้

## 🔍 **หากยังไม่ได้:**

### **1. ตรวจสอบ Render Status:**
- ดู Render status page
- ตรวจสอบ service outages

### **2. ตรวจสอบ Logs:**
- ดู detailed error messages
- ตรวจสอบ connection attempts

### **3. Contact Support:**
- Render support
- Database provider support
