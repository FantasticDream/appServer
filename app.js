const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const config = require('./config');
const authRoutes = require('./routes/auth');

const app = express();

// 中间件
app.use(cors());
app.use(cookieParser());
app.use(express.json());

// 路由
app.use('/api/auth', authRoutes);

// 连接MongoDB
mongoose.connect(config.mongoUri, {
  user: 'cc',         // 用户名
  pass: 'cc',         // 密码
  authSource: 'admin' // 认证数据库（必须指定，因为初始化的用户在 admin 库）
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// 启动服务器
app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});