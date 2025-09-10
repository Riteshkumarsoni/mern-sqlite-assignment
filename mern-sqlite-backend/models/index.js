// models/index.js
const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'db.sqlite'),
  logging: false,
});

const User = require('./user')(sequelize, DataTypes);
const Student = require('./student')(sequelize, DataTypes);

// Associations (one-to-one between User and Student)
User.hasOne(Student, { foreignKey: 'userId', onDelete: 'CASCADE' });
Student.belongsTo(User, { foreignKey: 'userId' });

module.exports = { sequelize, Sequelize, User, Student };
