// test_products_api_ps.js - ทดสอบ API Products ด้วย PowerShell
const { exec } = require('child_process');
const util = require('util');
const execAsync = util.promisify(exec);

const BASE_URL = 'http://localhost:3000';

// ข้อมูลทดสอบ
const testProduct = {
  name: 'สินค้าทดสอบ API',
  description: 'สินค้าสำหรับทดสอบ API ว่าดึงข้อมูลครบหรือไม่',
  sku: 'TEST001',
  barcode: '1234567890123',
  currentStock: 100,
  minStockQuantity: 10,
  maxStockQuantity: 1000,
  price: 99.99,
  costPrice: 50.00,
  weight: 0.5,
  dimensions: '10x20x30cm',
  imageUrl: 'https://example.com/test-image.jpg',
  status: 'active',
  categoryId: null,
  supplierId: null
};

async function testProductsAPI() {
  console.log('🧪 เริ่มทดสอบ Products API ด้วย PowerShell...\n');

  try {
    // 1. ทดสอบ GET /api/products (ดึงสินค้าทั้งหมด)
    console.log('📋 1. ทดสอบ GET /api/products (ดึงสินค้าทั้งหมด)');
    
    const getAllCommand = `powershell -Command "Invoke-WebRequest -Uri '${BASE_URL}/api/products' -Method GET | Select-Object -ExpandProperty Content"`;
    const getAllResult = await execAsync(getAllCommand);
    
    if (getAllResult.stdout) {
      console.log('✅ สำเร็จ: ดึงสินค้าทั้งหมดได้');
      
      try {
        const allProducts = JSON.parse(getAllResult.stdout.trim());
        console.log(`   จำนวนสินค้า: ${allProducts.length}`);
        
        if (allProducts.length > 0) {
          const firstProduct = allProducts[0];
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
      } catch (parseError) {
        console.log('   ข้อมูลที่ได้รับ:', getAllResult.stdout.substring(0, 200) + '...');
      }
    } else {
      console.log('❌ ล้มเหลว: ไม่สามารถดึงข้อมูลได้');
    }
    console.log('');

    // 2. ทดสอบ POST /api/products (เพิ่มสินค้าใหม่)
    console.log('📝 2. ทดสอบ POST /api/products (เพิ่มสินค้าใหม่)');
    
    const postData = JSON.stringify(testProduct);
    const createCommand = `powershell -Command "Invoke-WebRequest -Uri '${BASE_URL}/api/products' -Method POST -Body '${postData}' -ContentType 'application/json' | Select-Object -ExpandProperty Content"`;
    
    try {
      const createResult = await execAsync(createCommand);
      
      if (createResult.stdout) {
        console.log('✅ สำเร็จ: เพิ่มสินค้าใหม่ได้');
        
        try {
          const createdProduct = JSON.parse(createResult.stdout.trim());
          console.log('   ข้อมูลสินค้าที่สร้าง:');
          console.log(`     - ID: ${createdProduct.id}`);
          console.log(`     - Name: ${createdProduct.name}`);
          console.log(`     - SKU: ${createdProduct.sku}`);
          console.log(`     - Barcode: ${createdProduct.barcode}`);
          console.log(`     - Current Stock: ${createdProduct.currentStock}`);
          console.log(`     - Max Stock: ${createdProduct.maxStockQuantity}`);
          console.log(`     - Cost Price: ${createdProduct.costPrice}`);
          console.log(`     - Weight: ${createdProduct.weight}`);
          console.log(`     - Dimensions: ${createdProduct.dimensions}`);
          console.log(`     - Status: ${createdProduct.status}`);
          console.log(`     - Supplier ID: ${createdProduct.supplierId}`);
          console.log(`     - Created By: ${createdProduct.createdBy}`);
          
          const productId = createdProduct.id;
          
          // 3. ทดสอบ GET /api/products/:id (ดึงสินค้าตาม ID)
          console.log('\n🔍 3. ทดสอบ GET /api/products/:id (ดึงสินค้าตาม ID)');
          
          const getByIdCommand = `powershell -Command "Invoke-WebRequest -Uri '${BASE_URL}/api/products/${productId}' -Method GET | Select-Object -ExpandProperty Content"`;
          const getByIdResult = await execAsync(getByIdCommand);
          
          if (getByIdResult.stdout) {
            console.log('✅ สำเร็จ: ดึงสินค้าตาม ID ได้');
            
            try {
              const productById = JSON.parse(getByIdResult.stdout.trim());
              console.log('   ข้อมูลสินค้าที่ดึงได้:');
              console.log(`     - ID: ${productById.id}`);
              console.log(`     - Name: ${productById.name}`);
              console.log(`     - SKU: ${productById.sku}`);
              console.log(`     - Barcode: ${productById.barcode}`);
              console.log(`     - Current Stock: ${productById.currentStock}`);
              console.log(`     - Max Stock: ${productById.maxStockQuantity}`);
              console.log(`     - Cost Price: ${productById.costPrice}`);
              console.log(`     - Weight: ${productById.weight}`);
              console.log(`     - Dimensions: ${productById.dimensions}`);
              console.log(`     - Status: ${productById.status}`);
              console.log(`     - Supplier ID: ${productById.supplierId}`);
              console.log(`     - Created By: ${productById.createdBy}`);
            } catch (parseError) {
              console.log('   ข้อมูลที่ได้รับ:', getByIdResult.stdout.substring(0, 200) + '...');
            }
          } else {
            console.log('❌ ล้มเหลว: ไม่สามารถดึงสินค้าตาม ID ได้');
          }
          
          // 4. ทดสอบ DELETE /api/products/:id (ลบสินค้า)
          console.log('\n🗑️ 4. ทดสอบ DELETE /api/products/:id (ลบสินค้า)');
          
          const deleteCommand = `powershell -Command "Invoke-WebRequest -Uri '${BASE_URL}/api/products/${productId}' -Method DELETE | Select-Object -ExpandProperty Content"`;
          const deleteResult = await execAsync(deleteCommand);
          
          if (deleteResult.stdout) {
            console.log('✅ สำเร็จ: ลบสินค้าได้');
            try {
              const deleteData = JSON.parse(deleteResult.stdout.trim());
              console.log(`   ลบสินค้า ID: ${deleteData.id}`);
            } catch (parseError) {
              console.log('   ผลลัพธ์:', deleteResult.stdout);
            }
          } else {
            console.log('❌ ล้มเหลว: ไม่สามารถลบสินค้าได้');
          }
          
        } catch (parseError) {
          console.log('   ข้อมูลที่ได้รับ:', createResult.stdout.substring(0, 200) + '...');
        }
      } else {
        console.log('❌ ล้มเหลว: ไม่สามารถเพิ่มสินค้าใหม่ได้');
      }
      
    } catch (createError) {
      console.log('❌ ล้มเหลว: ไม่สามารถเพิ่มสินค้าใหม่ได้');
      console.log('   Error:', createError.message);
    }
    
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาดในการทดสอบ:', error.message);
  }
  
  console.log('\n🏁 เสร็จสิ้นการทดสอบ Products API');
}

// รันการทดสอบ
testProductsAPI();

