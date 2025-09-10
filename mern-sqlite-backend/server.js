// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize, User, Student } = require('./models');
const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/students', studentRoutes);

const PORT = process.env.PORT || 5000;

async function start() {
  await sequelize.sync({ alter: true }); // sync db (create tables)
  // create default admin if not exists
  const adminEmail = 'admin@example.com';
  const admin = await User.findOne({ where: { email: adminEmail }});
  if (!admin) {
    await User.create({ name: 'Admin', email: adminEmail, password: 'Admin@123', role: 'admin' });
    console.log('Created default admin -> email: admin@example.com password: Admin@123');
  }
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

start();
