const express = require('express');
const router = express.Router();
const { verifyToken, authorizeRoles } = require('../middleware/auth');
const { forwardRequest } = require('../controllers/proxyController');

// All equipment routes go through proxy
router.get('/', verifyToken, forwardRequest);
router.post('/', verifyToken, authorizeRoles('admin'), forwardRequest);
router.put('/:id', verifyToken, authorizeRoles('admin'), forwardRequest);
router.delete('/:id', verifyToken, authorizeRoles('admin'), forwardRequest);

module.exports = router;
