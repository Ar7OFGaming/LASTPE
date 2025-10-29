const express = require('express');
const router = express.Router();
const authController = require('../controllers/AuthController');
const { authenticateToken } = require('../config/jwt');

// Публичные маршруты
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/login-by-code', authController.loginByActivationCode);
router.post('/login/activation-code', authController.loginByActivationCode); // Дублируем для совместимости
router.get('/google/callback', authController.handleGoogleCallback);
router.post('/verify-activation-code', authController.verifyActivationCode);

// Защищенные маршруты
router.get('/me', authenticateToken, authController.getCurrentUser);
router.put('/me', authenticateToken, authController.updateUser);
router.get('/user/:email', authenticateToken, authController.getUserByEmail);

// Создание сотрудника (только для компаний)
router.post('/create-employee', authenticateToken, authController.createEmployee);

module.exports = router;
