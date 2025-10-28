const express = require('express');
const router = express.Router();
const axios = require('axios');
const querystring = require('querystring');
const User = require('../models/User');
const config = require('../config');

// 生成Coinbase授权链接
router.get('/login', (req, res) => {
  const params = querystring.stringify({
    client_id: config.coinbase.clientId,
    redirect_uri: config.coinbase.redirectUri,
    response_type: 'code',
    scope: config.coinbase.scope
  });
  res.redirect(`https://login.coinbase.com/oauth2/auth?${params}`);
});

// 处理回调
router.get('/callback', async (req, res) => {
  try {
    // 1. 获取访问令牌
    const tokenResponse = await axios.post('https://login.coinbase.com/oauth2/token', querystring.stringify({
      grant_type: 'authorization_code',
      code: req.query.code,
      client_id: config.coinbase.clientId,
      client_secret: config.coinbase.clientSecret,
      redirect_uri: config.coinbase.redirectUri
    }));

    const { access_token, refresh_token } = tokenResponse.data;

    // 2. 获取用户信息
    const userResponse = await axios.get('https://api.coinbase.com/v2/user', {
      headers: { Authorization: `Bearer ${access_token}` }
    });

    const userData = userResponse.data.data;

    // 3. 保存到MongoDB
    let user = await User.findOne({ coinbaseId: userData.id });
    if (user) {
      user.accessToken = access_token;
      user.refreshToken = refresh_token;
    } else {
      user = new User({
        coinbaseId: userData.id,
        name: userData.name,
        email: userData.email,
        accessToken: access_token,
        refreshToken: refresh_token
      });
    }
    await user.save();

    // 4. 重定向到前端
    res.redirect(`http://localhost:8080/success?user=${JSON.stringify(user.toObject())}`);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;