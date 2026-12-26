// CORS Configuration for ZapStock Backend
const corsOptions = {
  origin: [
    // Local Development
    'http://localhost:3000',
    'http://localhost:19006', // Expo default port
    'http://localhost:8081',  // Metro bundler
    
    // Android Emulator
    'http://10.0.2.2:3000',
    'http://10.0.2.2:19006',
    
    // iOS Simulator
    'http://localhost:3000',
    'http://localhost:19006',
    
    // LAN Development
    'http://192.168.1.100:3000',
    'http://192.168.1.100:19006',
    'http://192.168.0.100:3000',
    'http://192.168.0.100:19006',
    
    // Allow all origins in development
    ...(__DEV__ ? ['*'] : [])
  ],
  
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  
  allowedHeaders: [
    'Origin',
    'X-Requested-With',
    'Content-Type',
    'Accept',
    'Authorization',
    'Cache-Control',
    'Pragma'
  ],
  
  credentials: true,
  
  optionsSuccessStatus: 200,
  
  preflightContinue: false
};

module.exports = corsOptions;

