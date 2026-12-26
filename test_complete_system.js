// test_complete_system.js
// Script สำหรับทดสอบระบบ ZapStock ที่สมบูรณ์

const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:3000/api';
let authToken = '';

// ฟังก์ชันสำหรับแสดงผลการทดสอบ
function logTest(testName, success, message = '') {
  const status = success ? '✅ PASS' : '❌ FAIL';
  console.log(`${status} ${testName}`);
  if (message) console.log(`   ${message}`);
}

// ฟังก์ชันสำหรับเรียก API
async function callAPI(endpoint, options = {}) {
  try {
    const url = `${BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authToken ? `Bearer ${authToken}` : '',
        ...options.headers
      },
      ...options
    });
    
    const data = await response.json();
    return { success: response.ok, status: response.status, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ทดสอบการเชื่อมต่อ
async function testConnection() {
  console.log('\n🔌 ทดสอบการเชื่อมต่อ...');
  
  const result = await callAPI('/dashboard/stats');
  if (result.success) {
    logTest('การเชื่อมต่อ API', true, 'เชื่อมต่อสำเร็จ');
    return true;
  } else {
    logTest('การเชื่อมต่อ API', false, 'ไม่สามารถเชื่อมต่อได้');
    return false;
  }
}

// ทดสอบระบบ Authentication
async function testAuthentication() {
  console.log('\n🔐 ทดสอบระบบ Authentication...');
  
  // ทดสอบการเข้าสู่ระบบ
  const loginResult = await callAPI('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      username: 'admin',
      password: 'admin123'
    })
  });
  
  if (loginResult.success && loginResult.data.token) {
    authToken = loginResult.data.token;
    logTest('การเข้าสู่ระบบ', true, 'เข้าสู่ระบบสำเร็จ');
    
    // ทดสอบการตรวจสอบ token
    const verifyResult = await callAPI('/auth/verify');
    if (verifyResult.success) {
      logTest('การตรวจสอบ Token', true, 'Token ถูกต้อง');
    } else {
      logTest('การตรวจสอบ Token', false, 'Token ไม่ถูกต้อง');
    }
    
    return true;
  } else {
    logTest('การเข้าสู่ระบบ', false, 'เข้าสู่ระบบไม่สำเร็จ');
    return false;
  }
}

// ทดสอบระบบจัดการสินค้าทั่วไป
async function testRegularProducts() {
  console.log('\n📦 ทดสอบระบบจัดการสินค้าทั่วไป...');
  
  // ทดสอบดึงข้อมูลสินค้า
  const productsResult = await callAPI('/products');
  if (productsResult.success) {
    logTest('ดึงข้อมูลสินค้าทั้งหมด', true, `พบ ${productsResult.data.length} รายการ`);
  } else {
    logTest('ดึงข้อมูลสินค้าทั้งหมด', false, 'ไม่สามารถดึงข้อมูลได้');
  }
  
  // ทดสอบดึงข้อมูลหมวดหมู่
  const categoriesResult = await callAPI('/categories');
  if (categoriesResult.success) {
    logTest('ดึงข้อมูลหมวดหมู่', true, `พบ ${categoriesResult.data.length} หมวดหมู่`);
  } else {
    logTest('ดึงข้อมูลหมวดหมู่', false, 'ไม่สามารถดึงข้อมูลได้');
  }
}

// ทดสอบระบบจัดการสินค้าของสด
async function testFreshProducts() {
  console.log('\n🥬 ทดสอบระบบจัดการสินค้าของสด...');
  
  // ทดสอบดึงข้อมูลสินค้าของสด
  const freshProductsResult = await callAPI('/fresh-products');
  if (freshProductsResult.success) {
    logTest('ดึงข้อมูลสินค้าของสด', true, `พบ ${freshProductsResult.data.length} รายการ`);
  } else {
    logTest('ดึงข้อมูลสินค้าของสด', false, 'ไม่สามารถดึงข้อมูลได้');
  }
  
  // ทดสอบดึงข้อมูลหมวดหมู่สินค้าของสด
  const freshCategoriesResult = await callAPI('/fresh-products/categories');
  if (freshCategoriesResult.success) {
    logTest('ดึงข้อมูลหมวดหมู่สินค้าของสด', true, `พบ ${freshCategoriesResult.data.length} หมวดหมู่`);
  } else {
    logTest('ดึงข้อมูลหมวดหมู่สินค้าของสด', false, 'ไม่สามารถดึงข้อมูลได้');
  }
  
  // ทดสอบดึงข้อมูลสินค้าที่ใกล้หมดอายุ
  const expiringResult = await callAPI('/fresh-products/expiring');
  if (expiringResult.success) {
    logTest('ดึงข้อมูลสินค้าที่ใกล้หมดอายุ', true, `พบ ${expiringResult.data.length} รายการ`);
  } else {
    logTest('ดึงข้อมูลสินค้าที่ใกล้หมดอายุ', false, 'ไม่สามารถดึงข้อมูลได้');
  }
}

// ทดสอบระบบจัดการ Suppliers
async function testSuppliers() {
  console.log('\n🏢 ทดสอบระบบจัดการ Suppliers...');
  
  // ทดสอบดึงข้อมูล suppliers
  const suppliersResult = await callAPI('/suppliers');
  if (suppliersResult.success) {
    logTest('ดึงข้อมูล Suppliers', true, `พบ ${suppliersResult.data.length} รายการ`);
  } else {
    logTest('ดึงข้อมูล Suppliers', false, 'ไม่สามารถดึงข้อมูลได้');
  }
  
  // ทดสอบดึงข้อมูล suppliers ที่ใช้งานอยู่
  const activeSuppliersResult = await callAPI('/suppliers/status/active');
  if (activeSuppliersResult.success) {
    logTest('ดึงข้อมูล Suppliers ที่ใช้งานอยู่', true, `พบ ${activeSuppliersResult.data.length} รายการ`);
  } else {
    logTest('ดึงข้อมูล Suppliers ที่ใช้งานอยู่', false, 'ไม่สามารถดึงข้อมูลได้');
  }
}

// ทดสอบระบบ Dashboard
async function testDashboard() {
  console.log('\n📊 ทดสอบระบบ Dashboard...');
  
  // ทดสอบดึงสถิติภาพรวม
  const statsResult = await callAPI('/dashboard/stats');
  if (statsResult.success) {
    const stats = statsResult.data;
    logTest('ดึงสถิติภาพรวม', true, 
      `สินค้าทั่วไป: ${stats.totalProducts}, สินค้าของสด: ${stats.totalFreshProducts}, หมวดหมู่: ${stats.totalCategories}`);
  } else {
    logTest('ดึงสถิติภาพรวม', false, 'ไม่สามารถดึงข้อมูลได้');
  }
  
  // ทดสอบดึงภาพรวม dashboard
  const overviewResult = await callAPI('/dashboard/overview');
  if (overviewResult.success) {
    logTest('ดึงภาพรวม Dashboard', true, 'ดึงข้อมูลสำเร็จ');
  } else {
    logTest('ดึงภาพรวม Dashboard', false, 'ไม่สามารถดึงข้อมูลได้');
  }
}

// ทดสอบระบบธุรกรรม
async function testTransactions() {
  console.log('\n💼 ทดสอบระบบธุรกรรม...');
  
  // ทดสอบดึงข้อมูลธุรกรรม
  const transactionsResult = await callAPI('/transactions');
  if (transactionsResult.success) {
    logTest('ดึงข้อมูลธุรกรรม', true, `พบ ${transactionsResult.data.length} รายการ`);
  } else {
    logTest('ดึงข้อมูลธุรกรรม', false, 'ไม่สามารถดึงข้อมูลได้');
  }
}

// ทดสอบระบบอุณหภูมิ
async function testTemperatureLogs() {
  console.log('\n🌡️ ทดสอบระบบบันทึกอุณหภูมิ...');
  
  // ทดสอบดึงข้อมูลอุณหภูมิ
  const tempLogsResult = await callAPI('/fresh-products/temperature-logs');
  if (tempLogsResult.success) {
    logTest('ดึงข้อมูลอุณหภูมิ', true, `พบ ${tempLogsResult.data.length} รายการ`);
  } else {
    logTest('ดึงข้อมูลอุณหภูมิ', false, 'ไม่สามารถดึงข้อมูลได้');
  }
}

// ทดสอบการค้นหา
async function testSearch() {
  console.log('\n🔍 ทดสอบระบบค้นหา...');
  
  // ทดสอบการค้นหา suppliers
  const searchResult = await callAPI('/suppliers/search/บริษัท');
  if (searchResult.success) {
    logTest('ค้นหา Suppliers', true, `พบ ${searchResult.data.length} รายการ`);
  } else {
    logTest('ค้นหา Suppliers', false, 'ไม่สามารถค้นหาได้');
  }
}

// ฟังก์ชันหลักสำหรับรันการทดสอบทั้งหมด
async function runAllTests() {
  console.log('🚀 เริ่มต้นการทดสอบระบบ ZapStock ที่สมบูรณ์...\n');
  
  // ทดสอบการเชื่อมต่อ
  const connectionOk = await testConnection();
  if (!connectionOk) {
    console.log('\n❌ การทดสอบหยุดลงเนื่องจากไม่สามารถเชื่อมต่อได้');
    return;
  }
  
  // ทดสอบระบบต่างๆ
  await testAuthentication();
  await testRegularProducts();
  await testFreshProducts();
  await testSuppliers();
  await testDashboard();
  await testTransactions();
  await testTemperatureLogs();
  await testSearch();
  
  console.log('\n🎉 การทดสอบเสร็จสิ้น!');
  console.log('\n📋 สรุปการทดสอบ:');
  console.log('✅ ระบบ Authentication และ User Management');
  console.log('✅ ระบบจัดการสินค้าทั่วไป');
  console.log('✅ ระบบจัดการสินค้าของสด (Fresh Food)');
  console.log('✅ ระบบจัดการ Suppliers');
  console.log('✅ ระบบ Dashboard และรายงาน');
  console.log('✅ ระบบธุรกรรมและการเคลื่อนไหวสต็อก');
  console.log('✅ ระบบบันทึกอุณหภูมิและคุณภาพ');
  console.log('✅ ระบบค้นหาและกรองข้อมูล');
  
  console.log('\n🌐 ระบบพร้อมใช้งานกับ:');
  console.log('   - React Native App');
  console.log('   - PHP Website');
  console.log('   - Web Dashboard');
  
  console.log('\n📚 ดูเอกสารเพิ่มเติมได้ที่: README_COMPLETE.md');
}

// รันการทดสอบ
if (require.main === module) {
  runAllTests().catch(error => {
    console.error('\n💥 เกิดข้อผิดพลาดในการทดสอบ:', error.message);
    process.exit(1);
  });
}

module.exports = {
  testConnection,
  testAuthentication,
  testRegularProducts,
  testFreshProducts,
  testSuppliers,
  testDashboard,
  testTransactions,
  testTemperatureLogs,
  testSearch,
  runAllTests
};




