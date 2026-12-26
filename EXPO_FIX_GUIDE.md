# 📱 แก้ไข Expo Go App - เข้าสู่ระบบไม่ได้

## ❌ **ปัญหาที่พบ:**
- Expo Go ยังเข้าสู่ระบบไม่ได้
- แสดง Error: "เกิดข้อผิดพลาดในการเข้าสู่ระบบ"
- Network request failed

## 🔍 **สาเหตุ:**
Frontend ยังใช้ URL เก่า: `http://10.214.162.160:3000`
Backend อยู่ที่: `https://zapstock-backend.onrender.com`

## 🛠️ **วิธีแก้ไข:**

### **1. หาไฟล์ Configuration ใน Expo App**

ค้นหาไฟล์ที่มี:
- `BASE_URL`
- `API_URL`
- `http://10.214.162.160:3000`

### **2. ไฟล์ที่ต้องแก้ไข:**

#### **ไฟล์: `src/config/Api.ts` หรือ `config/Api.js`**
```typescript
// เปลี่ยนจาก:
export const BASE_URL = 'http://10.214.162.160:3000';

// เป็น:
export const BASE_URL = 'https://zapstock-backend.onrender.com';
```

#### **ไฟล์: `src/services/api.ts`**
```typescript
// เปลี่ยนจาก:
const API_BASE_URL = 'http://10.214.162.160:3000';

// เป็น:
const API_BASE_URL = 'https://zapstock-backend.onrender.com';
```

#### **ไฟล์: `src/utils/constants.ts`**
```typescript
// เปลี่ยนจาก:
export const API_URL = 'http://10.214.162.160:3000';

// เป็น:
export const API_URL = 'https://zapstock-backend.onrender.com';
```

### **3. ตรวจสอบไฟล์ที่อาจมี URL เก่า:**

#### **ค้นหาในโปรเจค:**
```bash
# ค้นหา URL เก่า
grep -r "10.214.162.160" src/
grep -r "localhost:3000" src/
grep -r "192.168" src/
```

#### **ไฟล์ที่ต้องตรวจสอบ:**
- `src/config/Api.ts`
- `src/services/api.ts`
- `src/utils/constants.ts`
- `app/config/api.ts`
- `config/api.js`
- `.env`
- `app.json`

### **4. ตัวอย่างการแก้ไข:**

#### **ไฟล์: `src/services/auth.ts`**
```typescript
// เปลี่ยนจาก:
const login = async (username: string, password: string) => {
  const response = await fetch('http://10.214.162.160:3000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });
  return response.json();
};

// เป็น:
const login = async (username: string, password: string) => {
  const response = await fetch('https://zapstock-backend.onrender.com/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });
  return response.json();
};
```

### **5. Clear Cache และ Restart:**

#### **Clear Expo Cache:**
```bash
# Clear cache
expo start --clear

# หรือ
npx expo start --clear
```

#### **Restart App:**
```bash
# Restart Expo
expo start

# หรือ
npx expo start
```

### **6. ตรวจสอบ Network:**

#### **ทดสอบ API ใน Browser:**
```
https://zapstock-backend.onrender.com/api/auth/login
https://zapstock-backend.onrender.com/api/products
```

#### **ทดสอบใน Expo:**
- เปิด Expo Go
- Scan QR code
- ลอง login

### **7. Debug Tips:**

#### **เพิ่ม Console Logs:**
```typescript
console.log('API Base URL:', BASE_URL);
console.log('Full URL:', `${BASE_URL}/api/auth/login`);
```

#### **ตรวจสอบ Network Requests:**
- เปิด Developer Tools
- ดู Network tab
- ตรวจสอบ URL ที่ถูกเรียก

### **8. Environment Variables (แนะนำ):**

#### **ไฟล์: `.env`**
```env
# Production
API_BASE_URL=https://zapstock-backend.onrender.com

# Development (ถ้าต้องการ)
# API_BASE_URL=http://localhost:3000
```

#### **ไฟล์: `src/config/env.ts`**
```typescript
export const API_BASE_URL = process.env.API_BASE_URL || 'https://zapstock-backend.onrender.com';
```

## 🚀 **ขั้นตอนการแก้ไข:**

1. **หาไฟล์ configuration**
2. **เปลี่ยน URL จาก `http://10.214.162.160:3000` เป็น `https://zapstock-backend.onrender.com`**
3. **Clear cache: `expo start --clear`**
4. **Restart app**
5. **ทดสอบการเชื่อมต่อ**

## ✅ **การทดสอบ:**

### **1. ทดสอบ API:**
```bash
curl https://zapstock-backend.onrender.com/api/auth/login
```

### **2. ทดสอบใน App:**
- เปิด Expo Go
- ลอง login
- ตรวจสอบ console logs

## 🎯 **ผลลัพธ์ที่คาดหวัง:**

หลังจากแก้ไขแล้ว:
- ✅ App จะเชื่อมต่อกับ Backend ได้
- ✅ Login จะทำงานได้
- ✅ ไม่มี Network Error
- ✅ API calls จะสำเร็จ

## 🔍 **หากยังไม่ได้:**

### **1. ตรวจสอบ Console Logs:**
- ดู error messages
- ตรวจสอบ URL ที่ถูกเรียก

### **2. ตรวจสอบ Network:**
- เปิด Developer Tools
- ดู Network requests

### **3. ตรวจสอบ CORS:**
- Backend รองรับ CORS แล้ว
- ไม่ควรมี CORS errors
