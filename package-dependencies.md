# 📦 Dependencies ที่ต้องติดตั้งสำหรับหน้าเพิ่มสินค้า

## **Expo Dependencies:**
```bash
npx expo install expo-image-picker
npx expo install @react-native-picker/picker
```

## **หรือใช้ npm:**
```bash
npm install expo-image-picker @react-native-picker/picker
```

## **Dependencies ที่ใช้:**

### **1. expo-image-picker**
- **หน้าที่:** เลือกรูปภาพจากแกลเลอรี่และถ่ายรูป
- **ฟีเจอร์:** 
  - เลือกรูปจากแกลเลอรี่
  - ถ่ายรูปด้วยกล้อง
  - แปลงรูปเป็น base64
  - ขอสิทธิ์การเข้าถึง

### **2. @react-native-picker/picker**
- **หน้าที่:** Dropdown picker สำหรับเลือกหมวดหมู่และซัพพลายเออร์
- **ฟีเจอร์:**
  - เลือกหมวดหมู่สินค้า
  - เลือกซัพพลายเออร์
  - รองรับ iOS และ Android

## **การใช้งาน:**

### **1. ติดตั้ง Dependencies:**
```bash
cd zap_stock
npx expo install expo-image-picker @react-native-picker/picker
```

### **2. รีสตาร์ท Expo:**
```bash
npx expo start --clear
```

### **3. ตรวจสอบ Permissions:**
- **iOS:** ต้องเพิ่มใน `app.json`
- **Android:** ต้องเพิ่มใน `app.json`

### **4. app.json Configuration:**
```json
{
  "expo": {
    "plugins": [
      [
        "expo-image-picker",
        {
          "photosPermission": "แอปต้องการเข้าถึงรูปภาพของคุณเพื่อเลือกรูปสินค้า",
          "cameraPermission": "แอปต้องการใช้กล้องเพื่อถ่ายรูปสินค้า"
        }
      ]
    ]
  }
}
```

## **การทดสอบ:**

### **1. เลือกรูปภาพ:**
- กดปุ่ม "เลือกรูปจากแกลเลอรี่"
- เลือกรูปภาพที่ต้องการ
- รูปภาพจะแสดงใน preview

### **2. ถ่ายรูป:**
- กดปุ่ม "ถ่ายรูป"
- ถ่ายรูปสินค้า
- รูปภาพจะแสดงใน preview

### **3. อัปโหลดรูปภาพ:**
- กดปุ่ม "อัปโหลดรูปภาพ"
- รอการอัปโหลด
- แสดง URL ที่ได้

### **4. บันทึกสินค้า:**
- กรอกข้อมูลสินค้า
- กดปุ่ม "บันทึกสินค้า"
- รอการบันทึก
- แสดงข้อความสำเร็จ

## **หมายเหตุ:**
- ต้องมี Backend ที่รันอยู่
- ต้องมี API endpoints ที่ถูกต้อง
- ต้องมี uploads folder ใน Backend
- ต้องมี CORS configuration ที่ถูกต้อง

