require('dotenv').config();
module.exports = {
  coinbase: {
    clientId: '4f97d657-a029-4434-800d-5cf79dfdb50e',
    clientSecret: '+5T5m7jRQJA2KgDgywsd0jUtPCQwkNNSgsK3DOGHQ5F9WTWVeJMb9LWgXB7CIUAj2rWK/XJhDkG/LazZX8XSIw==',
    redirectUri: process.env.COINBASE_REDIRECT_URI || 'http://49.51.71.191:18080/callback',
    scope: 'wallet:accounts:read'
  },
  mongoUri: process.env.MONGO_URI || 'mongodb://49.51.71.191:27017/coinbase-auth',
  port: process.env.PORT || 3000
};