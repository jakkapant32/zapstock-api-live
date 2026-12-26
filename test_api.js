// ========================================
// ทดสอบ API Endpoints
// ========================================

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 เริ่มทดสอบ API Endpoints...\n');

  const endpoints = [
    { name: 'Health Check', url: '/api/health' },
    { name: 'Test Connection', url: '/api/test' },
    { name: 'Users', url: '/api/users' },
    { name: 'Products', url: '/api/products' },
    { name: 'Categories', url: '/api/categories' },
    { name: 'Fresh Products', url: '/api/fresh-products' },
    { name: 'Expiring Products', url: '/api/expiring-products' },
    { name: 'Product Stats', url: '/api/product-stats' },
    { name: 'Dashboard Stats', url: '/api/dashboard/stats' },
    { name: 'Top Products', url: '/api/dashboard/top-products' },
    { name: 'Transactions', url: '/api/transactions' },
    { name: 'Profile Stats', url: '/api/profile/stats' }
  ];

  for (const endpoint of endpoints) {
    try {
      console.log(`🔍 ทดสอบ: ${endpoint.name}`);
      const response = await fetch(`${BASE_URL}${endpoint.url}`);
      const data = await response.json();
      
      if (response.ok) {
        console.log(`   ✅ สำเร็จ: ${data.success ? 'Yes' : 'No'}`);
        console.log(`   📊 ข้อมูล: ${data.data ? data.data.length || 'Object' : 'N/A'} items`);
      } else {
        console.log(`   ❌ ล้มเหลว: ${data.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.log(`   ❌ ข้อผิดพลาด: ${error.message}`);
    }
    console.log('');
  }

  console.log('✅ การทดสอบเสร็จสิ้น!');
}

// รันการทดสอบ
testAPI().catch(console.error);


