# 🌐 API Configuration สำหรับ Frontend

## 📱 React Native App Configuration

### ไฟล์: `src/config/Api.ts` หรือ `config/Api.js`

```typescript
// สำหรับ Production (Render.com)
export const BASE_URL = 'https://zapstock-backend.onrender.com';

// สำหรับ Development (Local)
// export const BASE_URL = 'http://localhost:3000';

// สำหรับ Mobile Development (Android Emulator)
// export const BASE_URL = 'http://10.0.2.2:3000';

// สำหรับ LAN Development
// export const BASE_URL = 'http://10.214.162.160:3000';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/api/auth/login',
  REGISTER: '/api/auth/register',
  VERIFY: '/api/auth/verify',
  
  // Products
  PRODUCTS: '/api/products',
  CATEGORIES: '/api/categories',
  
  // Dashboard
  DASHBOARD_STATS: '/api/dashboard/stats',
  
  // Profile
  PROFILE: '/api/profile',
  
  // Health Check
  HEALTH: '/api/health'
};
```

## 🔧 การใช้งาน

### 1. อัปเดต Frontend Configuration

ใน React Native app ของคุณ:

```typescript
// src/services/api.ts
import { BASE_URL, API_ENDPOINTS } from '../config/Api';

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

// ตัวอย่างการใช้งาน
export const getProducts = () => apiCall(API_ENDPOINTS.PRODUCTS);
export const getCategories = () => apiCall(API_ENDPOINTS.CATEGORIES);
export const login = (credentials: any) => apiCall(API_ENDPOINTS.LOGIN, {
  method: 'POST',
  body: JSON.stringify(credentials),
});
```

### 2. Environment Variables (แนะนำ)

สร้างไฟล์ `.env`:

```env
# Production
API_BASE_URL=https://zapstock-backend.onrender.com

# Development
# API_BASE_URL=http://localhost:3000
# API_BASE_URL=http://10.214.162.160:3000
```

## 🚀 การ Deploy

### 1. Commit และ Push ไปยัง GitHub
```bash
git add .
git commit -m "Update API configuration for Render.com"
git push origin main
```

### 2. Render จะ Deploy อัตโนมัติ

### 3. อัปเดต Frontend
- เปลี่ยน `BASE_URL` เป็น `https://zapstock-backend.onrender.com`
- Test การเชื่อมต่อ

## ✅ การทดสอบ

### 1. ทดสอบ API
```bash
curl https://zapstock-backend.onrender.com/api/health
```

### 2. ทดสอบใน Browser
```
https://zapstock-backend.onrender.com/api/products
```

## 🔒 Security Notes

- ใช้ HTTPS สำหรับ Production
- CORS ถูกตั้งค่าให้รองรับ Render.com แล้ว
- API มี fallback system เมื่อ database ไม่พร้อม
