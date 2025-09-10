# MERN Stack Intern Assignment 🚀

A mini-project built with **MERN + SQLite** to demonstrate authentication, role-based access, and CRUD dashboards.

---

## 📌 Features
- **Authentication**
  - Sign Up & Login with JWT authentication
  - Passwords hashed with bcrypt
- **Role-based Access**
  - **Admin**
    - View all students
    - Add / Edit / Delete student records
  - **Student**
    - View own profile
    - Update profile (name, email, course)
- **Student Entity**
  - Name, Email, Course, Enrollment Date
- **Frontend**
  - React (with Protected Routes)
  - Login & Signup Pages
  - Admin & Student Dashboards
- **Backend**
  - Node.js + Express
  - SQLite (auto-created `db.sqlite`)
  - APIs with role-based access control

---

## 📂 Project Structure
mern-sqlite-assignment/
│
├── mern-sqlite-backend/ # Node.js + Express + SQLite
│ ├── models/ # DB Models (User, Student)
│ ├── routes/ # Auth & Student APIs
│ ├── middleware/ # Auth middleware
│ ├── server.js # Entry point
│ └── db.sqlite # Auto-created DB file
│
└── mern-sqlite-frontend/ # React Frontend
├── src/components/ # UI Components
├── src/utils/ # API config
├── src/App.js # Routes
└── public/index.html


---

## ⚙️ Installation & Setup

### 1. Clone Repo
```bash
git clone https://github.com/Riteshkumarsoni/mern-sqlite-assignment.git
cd mern-sqlite-assignment


Default Admin User:

email: admin@example.com
password: Admin@123