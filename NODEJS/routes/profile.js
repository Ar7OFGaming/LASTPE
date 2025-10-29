const express = require('express');
const router = express.Router();
const profileController = require('../controllers/ProfileController');
const { authenticateToken, optionalAuth } = require('../config/jwt');
const multer = require('multer');

// Настраиваем multer для хранения файлов в памяти
const storage = multer.memoryStorage();
const upload = multer({ storage: storage, limits: { fileSize: 50 * 1024 * 1024 } }); // Лимит 50MB

// Protected routes
router.post('/', authenticateToken, profileController.createOrUpdateProfile);
router.get('/me', authenticateToken, profileController.getCurrentUserProfile);
router.get('/user/:userId', authenticateToken, profileController.getProfileByUserId);
router.get('/company/:companyId', authenticateToken, profileController.getCompanyProfiles);
router.get('/all', authenticateToken, profileController.getAllProfiles);
router.put('/:userId/status', authenticateToken, profileController.updateProfileStatus);
router.post('/employee', authenticateToken, profileController.createEmployeeProfile);
router.post('/:userId/assign-job-role', authenticateToken, profileController.assignJobRoleToUser);

// Analyze competencies (Button 1) - теперь с файлами
router.post('/analyze-competencies', upload.array('files', 10), profileController.analyzeCompetencies);

// Public routes
router.get('/email/:email', profileController.findProfileByEmail);
router.get('/search', profileController.searchProfileByEmail);
router.post('/create', profileController.createEmployeeProfile);
router.post('/assign-job-role-flexible', profileController.assignJobRoleFlexible);

module.exports = router;
