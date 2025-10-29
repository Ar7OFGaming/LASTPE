const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../config/jwt');
const jobRoleController = require('../controllers/JobRoleController');

// GET relevant job roles for the current authenticated user
router.get('/', authenticateToken, jobRoleController.getJobRoles);

// GET all job roles (for admins)
router.get('/all', authenticateToken, jobRoleController.getAllJobRoles);

// GET job role by ID
router.get('/:id', authenticateToken, jobRoleController.getJobRoleById);

// POST create new job role
router.post('/', authenticateToken, jobRoleController.createJobRole);

// PUT update job role
router.put('/:id', authenticateToken, jobRoleController.updateJobRole);

// DELETE job role
router.delete('/:id', authenticateToken, jobRoleController.deleteJobRole);

module.exports = router;
