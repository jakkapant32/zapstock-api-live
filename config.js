const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

function isLocalDatabase(url) {
  return /localhost|127\.0\.0\.1/.test(url || '');
}

const databaseUrl = process.env.DATABASE_URL || '';

module.exports = {
  database: {
    url: databaseUrl,
    ssl: process.env.DATABASE_SSL === 'false' || isLocalDatabase(databaseUrl)
      ? false
      : { rejectUnauthorized: false }
  },

  port: process.env.PORT || 3000,
  host: process.env.HOST || '0.0.0.0',

  cors: {
    allowedOrigins: [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:8081',
      'http://localhost:19006',
      'http://10.0.2.2:3000',
      'http://192.168.137.1:3000',
      'http://192.168.137.1:3001',
      'https://zapstock-backend.onrender.com',
      'https://*.onrender.com',
      '*'
    ]
  },

  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100
  },

  upload: {
    maxSize: '25mb',
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    uploadDir: './uploads'
  }
};
