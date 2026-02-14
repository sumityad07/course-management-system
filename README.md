# 🎓 Course Management System - MERN Stack

A full-stack web application for managing online courses with user authentication, enrollment system, and admin dashboard.

---

## 🌐 Live Demo

- **Frontend:** https://course-management-system-gold-omega.vercel.app/
- **Backend API:** https://course-management-system-js3c.onrender.com

---

## 🔐 Test Credentials

**Admin:** `admin@test.com` / `admin123` (Create, edit, delete courses, view analytics)  
**User:** `user@test.com` / `user123` (Browse courses, enroll/unenroll, view dashboard)

---

## ✨ Features

**User:** Register/Login, Browse courses, Enroll/Unenroll, Personal dashboard  
**Admin:** Create/Edit/Delete courses, View analytics, Manage enrollments  
**General:** JWT authentication, Responsive design, Protected routes, Real-time tracking

---

## 🛠️ Tech Stack

**Frontend:** React.js, React Router, Axios, Context API, CSS3  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs  
**Deployment:** Vercel (Frontend), Render (Backend), MongoDB Atlas (Database)

---


---

## 🚀 Local Setup

### Prerequisites
Node.js (v14+), MongoDB Atlas account, Git

### Installation

**1. Clone & Install Backend**

git clone https://github.com/yourusername/course-management-system.git
cd course-management-system/backend
npm install
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
NODE_ENV=development
3. Seed Database & Start Backend

Bash

node seed.js
npm run dev
4. Install & Start Frontend

Bash

cd ../frontend
npm install
5. Create frontend/.env

env

REACT_APP_API_URL=http://localhost:5000/api
6. Start Frontend

Bash

npm start
Access: Frontend at http://localhost:3000, Backend at http://localhost:5000

🔌 API Endpoints
Authentication
POST /api/auth/register - Register new user
POST /api/auth/login - Login user
GET /api/auth/profile - Get user profile (Auth required)
Courses
GET /api/courses - Get all courses
GET /api/courses/:id - Get single course
POST /api/courses - Create course (Admin only)
PUT /api/courses/:id - Update course (Admin only)
DELETE /api/courses/:id - Delete course (Admin only)
Enrollment
GET /api/enroll/my-courses - Get enrolled courses (Auth required)
POST /api/enroll/:courseId - Enroll in course (Auth required)
DELETE /api/enroll/:courseId - Unenroll from course (Auth required)
🧪 Testing Checklist
User Flow: Register → Login → Browse courses → Enroll → View dashboard → Unenroll
Admin Flow: Login → Create course → Edit course → Delete course → View analytics

🔒 Security Features
JWT token authentication
Password hashing with bcrypt
Protected API routes
Role-based access control (User/Admin)
CORS configuration
Environment variables for secrets
Input validation
🌟 Future Enhancements
Course progress tracking, Video uploads, Ratings & reviews, Search & filters, Payment integration, Email notifications, Certificates, Quizzes, Dark mode


