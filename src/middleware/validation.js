const Joi = require('joi');
const bcrypt = require('bcryptjs');

// User validation schema
const userValidationSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  age: Joi.number().integer().min(18).max(120),
  role: Joi.string().valid('user', 'admin'),
  isActive: Joi.boolean()
});

const updateUserValidationSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(50),
  email: Joi.string().email(),
  password: Joi.string().min(6),
  firstName: Joi.string().min(2).max(50),
  lastName: Joi.string().min(2).max(50),
  age: Joi.number().integer().min(18).max(120),
  role: Joi.string().valid('user', 'admin'),
  isActive: Joi.boolean()
}).min(1); // At least one field should be updated

const validateUser = (req, res, next) => {
  const { error } = userValidationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ 
      error: error.details[0].message 
    });
  }
  next();
};

const validateUpdateUser = (req, res, next) => {
  const { error } = updateUserValidationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ 
      error: error.details[0].message 
    });
  }
  next();
};

// Hash password before saving
const hashPassword = async (req, res, next) => {
  try {
    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      req.body.password = await bcrypt.hash(req.body.password, salt);
    }
    next();
  } catch (error) {
    res.status(500).json({ error: 'Error hashing password' });
  }
};

module.exports = {
  validateUser,
  validateUpdateUser,
  hashPassword
};