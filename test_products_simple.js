// test_products_simple.js - ทดสอบ API Products แบบง่าย
const BASE_URL = 'http://localhost:3000';

// ข้อมูลทดสอบแบบง่าย
const simpleProduct = {
  name: 'สินค้าทดสอบ',
  currentStock: 100,
  minStockQuantity: 10,
  price: 99.99
};

async function testSimpleAPI() {
  console.log('🧪 ทดสอบ API Products แบบง่าย...\n');

  try {
    // 1. ทดสอบ GET /api/products
    console.log('📋 1. ทดสอบ GET /api/products');
    const response = await fetch(`${BASE_URL}/api/products`);
    
    if (response.ok) {
      const products = await response.json();
      console.log('✅ สำเร็จ: ดึงสินค้าได้');
      console.log(`   จำนวนสินค้า: ${products.length}`);
    } else {
      console.log('❌ ล้มเหลว:', response.status);
    }
    console.log('');

    // 2. ทดสอบ POST /api/products แบบง่าย
    console.log('📝 2. ทดสอบ POST /api/products (ข้อมูลแบบง่าย)');
    console.log('   ข้อมูลที่จะส่ง:', JSON.stringify(simpleProduct, null, 2));
    
    const createResponse = await fetch(`${BASE_URL}/api/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(simpleProduct)
    });
    
    console.log('   Response Status:', createResponse.status);
    console.log('   Response Headers:', Object.fromEntries(createResponse.headers.entries()));
    
    if (createResponse.ok) {
      const result = await createResponse.json();
      console.log('✅ สำเร็จ: เพิ่มสินค้าได้');
      console.log('   ผลลัพธ์:', result);
    } else {
      const errorText = await createResponse.text();
      console.log('❌ ล้มเหลว: ไม่สามารถเพิ่มสินค้าได้');
      console.log('   Error Response:', errorText);
      
      try {
        const errorJson = JSON.parse(errorText);
        console.log('   Error JSON:', errorJson);
      } catch (e) {
        console.log('   ไม่สามารถ parse error เป็น JSON ได้');
      }
    }
    
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
    console.error('   Stack:', error.stack);
  }
  
  console.log('\n🏁 เสร็จสิ้นการทดสอบ');
}

// รันการทดสอบ
testSimpleAPI();

