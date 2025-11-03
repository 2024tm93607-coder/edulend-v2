const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/passwordHelper');
const { signToken } = require('../utils/jwtHelper');
const { StatusCodes } = require('http-status-codes'); // <-- use npm package

// Register
const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const hashed = await hashPassword(password);
    const user = await User.create({ name, email, password: hashed, role });

    res.status(StatusCodes.CREATED).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (err) {
    next(err);
  }
};

// Login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user)
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ message: 'Invalid credentials' });

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch)
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ message: 'Invalid credentials' });

    const token = signToken({ id: user._id, role: user.role });
    res.status(StatusCodes.OK).json({ token });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, register };
