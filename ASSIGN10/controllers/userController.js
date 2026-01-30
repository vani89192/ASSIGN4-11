const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');
const userService = require('../services/userService');

exports.createUser = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password, age } = req.body;

    const existing = await userService.findByEmail(email);
    if (existing.data) return res.status(409).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await userService.createUser({
      name,
      email,
      password: hashedPassword,
      age
    });

    if (error) throw error;

    res.status(201).json({ message: 'User created', user: data });
  } catch (err) {
    next(err);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    const { data, error } = await userService.getAllUsers();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const { data, error } = await userService.getUserById(req.params.id);
    if (error || !data) return res.status(404).json({ message: 'User not found' });
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.updateUser = async (req, res, next) => {
  try {
    const { data, error } = await userService.updateUser(req.params.id, req.body);
    if (error || data.length === 0) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User updated', user: data });
  } catch (err) {
    next(err);
  }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const { error } = await userService.deleteUser(req.params.id);
    if (error) throw error;
    res.json({ message: 'User deleted' });
  } catch (err) {
    next(err);
  }
};
