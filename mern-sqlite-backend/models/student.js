// models/student.js
module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define('Student', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    course: { type: DataTypes.STRING, allowNull: false },
    enrollmentDate: { type: DataTypes.DATEONLY, allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: false, unique: true }
  });

  return Student;
};
