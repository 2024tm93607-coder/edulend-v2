const express = require('express');
const router = express.Router();
const { verifyToken, authorizeRoles } = require('../middleware/auth');
const { forwardRequest } = require('../controllers/proxyController');

// User-related routes
router.get('/', verifyToken, authorizeRoles('admin'), forwardRequest); // Admin sees all users
router.get('/:id', verifyToken, forwardRequest); // User sees own info
router.put('/:id', verifyToken, forwardRequest); // Update user info
router.delete('/:id', verifyToken, authorizeRoles('admin'), forwardRequest); // Admin deletes user

module.exports = router;
