const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const equipmentRoutes = require('./equipment');
const bookingRoutes = require('./booking');
const userRoutes = require('./user');

router.use('/auth', authRoutes);
router.use('/equipment', equipmentRoutes);
router.use('/booking', bookingRoutes);
router.use('/user', userRoutes);

module.exports = router;
