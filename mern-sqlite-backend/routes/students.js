// routes/students.js
const express = require('express');
const router = express.Router();
const { Student, User } = require('../models');
const { authMiddleware, requireRole } = require('../middleware/auth');

// Admin: list all students
router.get('/', authMiddleware, requireRole('admin'), async (req, res) => {
  const students = await Student.findAll();
  res.json(students);
});

// Admin: create student (and user)
router.post('/', authMiddleware, requireRole('admin'), async (req, res) => {
  try {
    const { name, email, course, enrollmentDate, password = 'student123' } = req.body;
    // create user + student
    const user = await User.create({ name, email, password, role: 'student' });
    const student = await Student.create({ name, email, course, enrollmentDate: enrollmentDate || new Date().toISOString().slice(0,10), userId: user.id });
    res.status(201).json(student);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Error creating student' });
  }
});

// Admin: edit student
router.put('/:id', authMiddleware, requireRole('admin'), async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ message: 'Not found' });
    const { name, email, course, enrollmentDate } = req.body;
    await student.update({ name, email, course, enrollmentDate });
    // update linked user name/email too
    const user = await User.findByPk(student.userId);
    if (user) await user.update({ name: name || user.name, email: email || user.email });
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Error updating' });
  }
});

// Admin: delete student (also deletes user via cascade)
router.delete('/:id', authMiddleware, requireRole('admin'), async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ message: 'Not found' });
    await student.destroy();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Error deleting' });
  }
});

// Student: get own profile
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const student = await Student.findOne({ where: { userId }});
    if (!student) return res.status(404).json({ message: 'Profile not found' });
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Student: update own profile
router.put('/me', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const student = await Student.findOne({ where: { userId }});
    if (!student) return res.status(404).json({ message: 'Profile not found' });
    const { name, email, course } = req.body;
    await student.update({ name: name || student.name, email: email || student.email, course: course || student.course });
    // update user model too
    const user = await User.findByPk(userId);
    if (user) await user.update({ name: student.name, email: student.email });
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Error updating profile' });
  }
});

module.exports = router;
