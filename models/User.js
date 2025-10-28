const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  coinbaseId: { type: String, unique: true },
  name: String,
  email: String,
  accessToken: String,
  refreshToken: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', userSchema);