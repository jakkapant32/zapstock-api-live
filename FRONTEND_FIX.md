# 🔧 แก้ไข Frontend Configuration

## ❌ **ปัญหาที่พบ:**
Frontend ยังใช้ URL เก่า: `http://10.214.162.160:3000`
Backend อยู่ที่: `https://zapstock-backend.onrender.com`

## 🛠️ **วิธีแก้ไข:**

### **1. หาไฟล์ Configuration ใน Frontend**

ค้นหาไฟล์ที่มี:
- `BASE_URL`
- `API_URL`
- `http://10.214.162.160:3000`

### **2. ไฟล์ที่ต้องแก้ไข:**

#### **React Native App:**
```typescript
// ไฟล์: src/config/Api.ts หรือ config/Api.js
// เปลี่ยนจาก:
export const BASE_URL = 'http://10.214.162.160:3000';

// เป็น:
export const BASE_URL = 'https://zapstock-backend.onrender.com';
```

#### **Expo App:**
```typescript
// ไฟล์: app/config/api.ts
// เปลี่ยนจาก:
const API_BASE_URL = 'http://10.214.162.160:3000';

// เป็น:
const API_BASE_URL = 'https://zapstock-backend.onrender.com';
```

### **3. ตัวอย่างการแก้ไข:**

#### **ไฟล์: `src/services/api.ts`**
```typescript
// เปลี่ยนจาก:
const BASE_URL = 'http://10.214.162.160:3000';

// เป็น:
const BASE_URL = 'https://zapstock-backend.onrender.com';

export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
```

#### **ไฟล์: `src/utils/constants.ts`**
```typescript
// เปลี่ยนจาก:
export const API_BASE_URL = 'http://10.214.162.160:3000';

// เป็น:
export const API_BASE_URL = 'https://zapstock-backend.onrender.com';
```

### **4. Environment Variables (แนะนำ):**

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

### **5. ตรวจสอบไฟล์ที่อาจมี URL เก่า:**

ค้นหาในโปรเจค:
```bash
# ค้นหา URL เก่า
grep -r "10.214.162.160" src/
grep -r "localhost:3000" src/
grep -r "192.168" src/
```

### **6. ไฟล์ที่ต้องตรวจสอบ:**

- `src/config/Api.ts`
- `src/services/api.ts`
- `src/utils/constants.ts`
- `app/config/api.ts`
- `config/api.js`
- `.env`
- `app.json` (Expo)

## 🚀 **ขั้นตอนการแก้ไข:**

1. **หาไฟล์ configuration**
2. **เปลี่ยน URL จาก `http://10.214.162.160:3000` เป็น `https://zapstock-backend.onrender.com`**
3. **Restart app**
4. **ทดสอบการเชื่อมต่อ**

## ✅ **การทดสอบ:**

### **1. ทดสอบใน Browser:**
```
https://zapstock-backend.onrender.com/api/products
```

### **2. ทดสอบใน App:**
- เปิด app
- ลอง login
- ตรวจสอบ console logs

## 🔍 **Debug Tips:**

### **1. ตรวจสอบ Console Logs:**
```typescript
console.log('API Base URL:', BASE_URL);
console.log('Full URL:', `${BASE_URL}/api/auth/login`);
```

### **2. ตรวจสอบ Network Requests:**
- เปิด Developer Tools
- ดู Network tab
- ตรวจสอบ URL ที่ถูกเรียก

## 📱 **สำหรับ React Native:**

### **1. Clear Cache:**
```bash
# Expo
expo start --clear

# React Native CLI
npx react-native start --reset-cache
```

### **2. Rebuild App:**
```bash
# Android
npx react-native run-android

# iOS
npx react-native run-ios
```

## 🎯 **ผลลัพธ์ที่คาดหวัง:**

หลังจากแก้ไขแล้ว:
- ✅ App จะเชื่อมต่อกับ Backend ได้
- ✅ Login จะทำงานได้
- ✅ ไม่มี Network Error
- ✅ API calls จะสำเร็จ
