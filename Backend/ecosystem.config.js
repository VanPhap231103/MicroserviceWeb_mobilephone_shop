module.exports = {
  apps: [
    {
      name: 'api-gateway:dev',
      script: 'src/server.ts',
      cwd: './Backend/api-gateway',
      interpreter: 'tsx',
      watch: ['src'],
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
        FRONTEND_URL: 'http://localhost:5173',
        USER_SERVICE_URL: 'http://localhost:5001',
        PRODUCT_SERVICE_URL: 'http://localhost:5002',
        ORDER_SERVICE_URL: 'http://localhost:5003',
        LOCATION_SERVICE_URL: 'http://localhost:5004',
        PROMOTION_SERVICE_URL: 'http://localhost:5005',
        REVIEW_SERVICE_URL: 'http://localhost:5006',
        SEARCH_SERVICE_URL: 'http://localhost:5007',
        CHATBOT_SERVICE_URL: 'http://localhost:5008'
      },
      instances: 1,
      autorestart: true,
      max_memory_restart: '1G',
      time: true
    },
    {
      name: 'user-service:dev',
      script: 'src/server.ts',
      cwd: './Backend/user-service',
      interpreter: 'tsx',
      watch: ['src'],
      env: {
        NODE_ENV: 'development',
        PORT: 5001,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here',
        JWT_EXPIRES_IN: '24h'
      },
      instances: 1,
      autorestart: true,
      max_memory_restart: '1G',
      time: true
    },
    {
      name: 'api-gateway',
      script: './api-gateway/dist/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
        JWT_SECRET: 'your_super_secret_jwt_key_here',
        FRONTEND_URL: 'http://localhost:8080',
        USER_SERVICE_URL: 'http://localhost:5001',
        PRODUCT_SERVICE_URL: 'http://localhost:5002',
        ORDER_SERVICE_URL: 'http://localhost:5003',
        LOCATION_SERVICE_URL: 'http://localhost:5004',
        PROMOTION_SERVICE_URL: 'http://localhost:5005',
        REVIEW_SERVICE_URL: 'http://localhost:5006',
        SEARCH_SERVICE_URL: 'http://localhost:5007',
        CHATBOT_SERVICE_URL: 'http://localhost:5008'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/api-gateway-error.log',
      out_file: './logs/api-gateway-out.log',
      log_file: './logs/api-gateway-combined.log',
      time: true
    },
    {
      name: 'user-service',
      script: './user-service/dist/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 5001,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here',
        JWT_EXPIRES_IN: '24h'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/user-service-error.log',
      out_file: './logs/user-service-out.log',
      log_file: './logs/user-service-combined.log',
      time: true
    },
    {
      name: 'product-service',
      script: './product-service/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 5002,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/product-service-error.log',
      out_file: './logs/product-service-out.log',
      log_file: './logs/product-service-combined.log',
      time: true
    },
    {
      name: 'order-service',
      script: './order-service/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 5003,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/order-service-error.log',
      out_file: './logs/order-service-out.log',
      log_file: './logs/order-service-combined.log',
      time: true
    },
    {
      name: 'location-service',
      script: './location-service/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 5004,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/location-service-error.log',
      out_file: './logs/location-service-out.log',
      log_file: './logs/location-service-combined.log',
      time: true
    },
    {
      name: 'promotion-service',
      script: './promotion-service/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 5005,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/promotion-service-error.log',
      out_file: './logs/promotion-service-out.log',
      log_file: './logs/promotion-service-combined.log',
      time: true
    },
    {
      name: 'review-service',
      script: './review-service/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 5006,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/review-service-error.log',
      out_file: './logs/review-service-out.log',
      log_file: './logs/review-service-combined.log',
      time: true
    },
    {
      name: 'search-service',
      script: './search-service/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 5007,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/search-service-error.log',
      out_file: './logs/search-service-out.log',
      log_file: './logs/search-service-combined.log',
      time: true
    },
    {
      name: 'chatbot-service',
      script: './chatbot-service/server.js',
      cwd: './Backend',
      env: {
        NODE_ENV: 'development',
        PORT: 5008,
        MONGODB_URI: 'mongodb://localhost:27017/mobile_shop_db',
        JWT_SECRET: 'your_super_secret_jwt_key_here'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      error_file: './logs/chatbot-service-error.log',
      out_file: './logs/chatbot-service-out.log',
      log_file: './logs/chatbot-service-combined.log',
      time: true
    }
  ]
};
