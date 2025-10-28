require('dotenv').config();
module.exports = {
  coinbase: {
    clientId: '',
    clientSecret: '',
    redirectUri: process.env.COINBASE_REDIRECT_URI || '',
    scope: 'wallet:accounts:read'
  },
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/coinbase-auth',
  port: process.env.PORT || 3000
};