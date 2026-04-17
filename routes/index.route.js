const express = require('express');
const router = express.Router();
const controller = require('../controllers/main.controller');

// Trang chủ
router.get('/', controller.home);

// Chọn theme bằng cookie
router.get('/set-theme/:theme', controller.setTheme);

// Đăng nhập
router.get('/login', controller.getLogin);
router.post('/login', controller.postLogin);

// Trang cá nhân profile
router.get('/profile', controller.profile);

// Đăng xuất
router.get('/logout', controller.logout);

module.exports = router;
