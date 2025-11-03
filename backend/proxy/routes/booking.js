const express = require('express');
const router = express.Router();
const { verifyToken, authorizeRoles } = require('../middleware/auth');
const { forwardRequest } = require('../controllers/proxyController');

// All booking routes go through proxy
router.get('/', verifyToken, forwardRequest);
router.post('/', verifyToken, forwardRequest); // Any authenticated user can create booking
router.put('/:id', verifyToken, authorizeRoles('admin'), forwardRequest); // Admin approves/rejects
router.delete('/:id', verifyToken, authorizeRoles('admin'), forwardRequest); // Admin cancels

module.exports = router;
