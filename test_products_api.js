// test_products_api.js - ทดสอบ API Products
// ใช้ fetch ที่มีอยู่แล้วใน Node.js 18+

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
  categoryId: null, // ไม่มีหมวดหมู่
  supplierId: null  // ไม่มีซัพพลายเออร์
};

async function testProductsAPI() {
  console.log('🧪 เริ่มทดสอบ Products API...\n');

  try {
    // 1. ทดสอบ GET /api/products (ดึงสินค้าทั้งหมด)
    console.log('📋 1. ทดสอบ GET /api/products (ดึงสินค้าทั้งหมด)');
    const getAllResponse = await fetch(`${BASE_URL}/api/products`);
    const allProducts = await getAllResponse.json();
    
    if (getAllResponse.ok) {
      console.log('✅ สำเร็จ: ดึงสินค้าทั้งหมดได้');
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
    } else {
      console.log('❌ ล้มเหลว:', allProducts.message);
    }
    console.log('');

    // 2. ทดสอบ POST /api/products (เพิ่มสินค้าใหม่)
    console.log('📝 2. ทดสอบ POST /api/products (เพิ่มสินค้าใหม่)');
    const createResponse = await fetch(`${BASE_URL}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testProduct)
    });
    
    const createdProduct = await createResponse.json();
    
    if (createResponse.ok) {
      console.log('✅ สำเร็จ: เพิ่มสินค้าใหม่ได้');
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
      const getByIdResponse = await fetch(`${BASE_URL}/api/products/${productId}`);
      const productById = await getByIdResponse.json();
      
      if (getByIdResponse.ok) {
        console.log('✅ สำเร็จ: ดึงสินค้าตาม ID ได้');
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
      } else {
        console.log('❌ ล้มเหลว:', productById.message);
      }
      
      // 4. ทดสอบ PUT /api/products/:id (อัปเดตสินค้า)
      console.log('\n🔄 4. ทดสอบ PUT /api/products/:id (อัปเดตสินค้า)');
      const updateData = {
        name: 'สินค้าทดสอบ API (อัปเดตแล้ว)',
        description: 'สินค้าที่อัปเดตแล้วสำหรับทดสอบ API',
        sku: 'TEST001-UPDATED',
        barcode: '9876543210987',
        currentStock: 200,
        maxStockQuantity: 2000,
        costPrice: 75.00,
        weight: 1.0,
        dimensions: '15x25x35cm',
        status: 'inactive'
      };
      
      const updateResponse = await fetch(`${BASE_URL}/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      });
      
      const updatedProduct = await updateResponse.json();
      
      if (updateResponse.ok) {
        console.log('✅ สำเร็จ: อัปเดตสินค้าได้');
        console.log('   ข้อมูลสินค้าหลังอัปเดต:');
        console.log(`     - Name: ${updatedProduct.name}`);
        console.log(`     - SKU: ${updatedProduct.sku}`);
        console.log(`     - Barcode: ${updatedProduct.barcode}`);
        console.log(`     - Current Stock: ${updatedProduct.currentStock}`);
        console.log(`     - Max Stock: ${updatedProduct.maxStockQuantity}`);
        console.log(`     - Cost Price: ${updatedProduct.costPrice}`);
        console.log(`     - Weight: ${updatedProduct.weight}`);
        console.log(`     - Dimensions: ${updatedProduct.dimensions}`);
        console.log(`     - Status: ${updatedProduct.status}`);
      } else {
        console.log('❌ ล้มเหลว:', updatedProduct.message);
      }
      
      // 5. ทดสอบ DELETE /api/products/:id (ลบสินค้า)
      console.log('\n🗑️ 5. ทดสอบ DELETE /api/products/:id (ลบสินค้า)');
      const deleteResponse = await fetch(`${BASE_URL}/api/products/${productId}`, {
        method: 'DELETE'
      });
      
      const deleteResult = await deleteResponse.json();
      
      if (deleteResponse.ok) {
        console.log('✅ สำเร็จ: ลบสินค้าได้');
        console.log(`   ลบสินค้า ID: ${deleteResult.id}`);
      } else {
        console.log('❌ ล้มเหลว:', deleteResult.message);
      }
      
    } else {
      console.log('❌ ล้มเหลว: ไม่สามารถเพิ่มสินค้าใหม่ได้');
      console.log('   Error:', createdProduct.message);
    }
    
  } catch (error) {
    console.error('❌ เกิดข้อผิดพลาดในการทดสอบ:', error.message);
  }
  
  console.log('\n🏁 เสร็จสิ้นการทดสอบ Products API');
}

// รันการทดสอบ
testProductsAPI();
