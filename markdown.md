# 🚀 Placement Prep Platform

A full-stack web application designed to help students prepare for placements with structured roadmaps, progress tracking, quizzes, and analytics.

---

# 📌 Project Overview

The Placement Prep Platform helps students:

* Follow a structured learning roadmap
* Track preparation progress
* Practice with quizzes
* Analyze performance
* Improve consistency

---

# 🧱 Tech Stack

## Frontend

* React.js
* Tailwind CSS
* Axios

## Backend

* Node.js
* Express.js

## Database

* MongoDB (Mongoose)

## Authentication

* JWT (JSON Web Tokens)
* bcrypt.js

## Tools

* Postman (API testing)
* Git & GitHub

---

# 🏗️ System Architecture

```
Client (React Frontend)
        |
        | HTTP Requests (REST APIs)
        v
Node.js + Express Backend
        |
        | Mongoose ODM
        v
MongoDB Database
```

---

# 🔄 Application Flow

## 1. User Authentication Flow

```
User Signup/Login
        ↓
Backend validates data
        ↓
Password hashed (bcrypt)
        ↓
JWT token generated
        ↓
Token sent to frontend
        ↓
Frontend stores token
```

---

## 2. Protected Route Flow

```
User sends request with token
        ↓
Middleware verifies JWT
        ↓
Access granted
        ↓
Controller processes request
```

---

## 3. Data Flow

```
Frontend (UI Interaction)
        ↓
API Call (Axios)
        ↓
Backend Controller
        ↓
Database Query (MongoDB)
        ↓
Response returned
        ↓
Frontend updates UI
```

---

# 👤 User Flow

## 🧑‍💻 New User

```
Visit App → Signup → Login → Dashboard → Start Learning
```

## 📚 Learning Flow

```
Select Roadmap → Complete Topics → Track Progress
```

## 🧠 Practice Flow

```
Take Quiz → Submit Answers → Get Score
```

## 📊 Analytics Flow

```
View Progress → Identify Weak Areas → Improve
```

---

# 📡 API Endpoints

## 🔐 Auth Routes

### Signup

```
POST /api/users/signup
```

### Login

```
POST /api/users/login
```

---

## 👤 User Routes

### Get Profile

```
GET /api/users/profile
```

### Update Progress

```
PUT /api/users/progress
```

---

# 🗂️ Folder Structure

```
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── userController.js
│
├── models/
│   └── User.js
│
├── routes/
│   └── userRoutes.js
│
├── middleware/
│   └── authMiddleware.js
│
├── server.js
├── .env
└── package.json

frontend/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.js
│
└── package.json
```

---

# 📊 Key Features

* User Authentication (JWT)
* Secure Password Hashing
* Progress Tracking Dashboard
* RESTful APIs
* Protected Routes
* Scalable Architecture

---

# 🧪 API Testing

Test APIs using Postman:

* Signup
* Login
* Get Profile
* Update Progress

---

# 🚀 Future Enhancements

* Quiz Module with DB
* Leaderboard System
* Company-wise Preparation
* AI Mock Interviews
* Real-time Analytics Dashboard
* Notifications & Streaks

---

# 💼 Resume Value

This project demonstrates:

* Full-stack development (MERN)
* API design and testing
* Authentication and security
* Product thinking and user flows

---

# ⚡ Setup Instructions

## Backend

```
cd backend
npm install
npm run dev
```

## Frontend

```
cd frontend
npm install
npm start
```

---

# 📌 Author

Built as a Product + Engineering Project for Placement Preparation 🚀