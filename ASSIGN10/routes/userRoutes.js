const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { createUserValidation, idValidation } = require('../validations/userValidation');

router.post('/', createUserValidation, userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', idValidation, userController.getUserById);
router.put('/:id', idValidation, userController.updateUser);
router.delete('/:id', idValidation, userController.deleteUser);

module.exports = router;
