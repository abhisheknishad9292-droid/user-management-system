const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');
const { 
  validateUser, 
  validateUpdateUser, 
  hashPassword 
} = require('../middleware/validation');

// Apply basic authentication to all user routes
router.use(authMiddleware);

// CRUD Routes
router.post('/users', validateUser, hashPassword, userController.createUser);
router.get('/users', userController.getAllUsers);
router.get('/users/search', userController.searchUsers);
router.get('/users/:id', userController.getUserById);
router.put('/users/:id', validateUpdateUser, hashPassword, userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;