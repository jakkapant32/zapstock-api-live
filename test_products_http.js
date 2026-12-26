// test_products_http.js - ทดสอบ API Products ด้วย http module
const http = require('http');

const BASE_URL = 'http://127.0.0.1:3000';

// ข้อมูลทดสอบแบบง่าย
const simpleProduct = {
  name: 'สินค้าทดสอบ',
  currentStock: 100,
  minStockQuantity: 10,
  price: 99.99
};

function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(responseData);
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: jsonData
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            data: responseData
          });
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

async function testHTTPAPI() {
  console.log('🧪 ทดสอบ API Products ด้วย HTTP module...\n');

  try {
    // 1. ทดสอบ GET /api/products
    console.log('📋 1. ทดสอบ GET /api/products');
    
    const getResponse = await makeRequest('GET', '/api/products');
    
    if (getResponse.status === 200) {
      console.log('✅ สำเร็จ: ดึงสินค้าได้');
      console.log(`   Status: ${getResponse.status}`);
      console.log(`   จำนวนสินค้า: ${getResponse.data.length}`);
      
      if (getResponse.data.length > 0) {
        const firstProduct = getResponse.data[0];
        console.log('   ตัวอย่างข้อมูลสินค้าแรก:');
        console.log(`     - ID: ${firstProduct.id}`);
        console.log(`     - Name: ${firstProduct.name}`);
        console.log(`     - SKU: ${firstProduct.sku || 'N/A'}`);
        console.log(`     - Barcode: ${firstProduct.barcode || 'N/A'}`);
        console.log(`     - Current Stock: ${firstProduct.currentStock}`);
        console.log(`     - Max Stock: ${firstProduct.maxStockQuantity || 'N/A'}`);
        console.log(`     - Cost Price: ${firstProduct.costPrice || 'N/A'}`);
        console.log(`     - Weight: ${firstProduct.weight || 'N/A'}`);
        console.log(`     - Dimensions: ${firstProduct.dimensions || 'N/A'}`);
        console.log(`     - Status: ${firstProduct.status || 'N/A'}`);
        console.log(`     - Supplier ID: ${firstProduct.supplierId || 'N/A'}`);
        console.log(`     - Created By: ${firstProduct.createdBy || 'N/A'}`);
      }
    } else {
      console.log('❌ ล้มเหลว:', getResponse.status);
      console.log('   Response:', getResponse.data);
    }
    console.log('');

    // 2. ทดสอบ POST /api/products
    console.log('📝 2. ทดสอบ POST /api/products');
    console.log('   ข้อมูลที่จะส่ง:', JSON.stringify(simpleProduct, null, 2));
    
    const postResponse = await makeRequest('POST', '/api/products', simpleProduct);
    
    console.log('   Response Status:', postResponse.status);
    console.log('   Response Headers:', postResponse.headers);
    
    if (postResponse.status === 201) {
      console.log('✅ สำเร็จ: เพิ่มสินค้าได้');
      console.log('   ผลลัพธ์:', postResponse.data);
    } else {
      console.log('❌ ล้มเหลว: ไม่สามารถเพิ่มสินค้าได้');
      console.log('   Status:', postResponse.status);
      console.log('   Response:', postResponse.data);
    }
    
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาด:', error.message);
    console.error('   Stack:', error.stack);
  }
  
  console.log('\n🏁 เสร็จสิ้นการทดสอบ');
}

// รันการทดสอบ
testHTTPAPI();
