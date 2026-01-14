# 🚀 Backend Developer Intern Assignment  
## Scalable REST API with Authentication & Role-Based Access

---

## 📌 Project Overview

This project is a **scalable backend REST API** built using **Node.js, Express.js, MongoDB**, and **JWT authentication**, along with a **basic React frontend** for API interaction.

It supports:
- User registration & login
- Role-based access control (**user / admin**)
- CRUD operations for tasks

The project follows **REST principles**, **secure authentication practices**, and a **modular structure** suitable for future scaling.

📚 Reference:  
- REST API Principles: https://restfulapi.net/

---

## 🛠 Tech Stack

### Backend
- **Node.js** – https://nodejs.org/
- **Express.js** – https://expressjs.com/
- **MongoDB + Mongoose** – https://mongoosejs.com/
- **JWT Authentication** – https://jwt.io/
- **bcrypt (password hashing)** – https://www.npmjs.com/package/bcrypt
- **dotenv (environment variables)** – https://www.npmjs.com/package/dotenv
- **CORS** – https://www.npmjs.com/package/cors

### Frontend
- **React.js** – https://react.dev/
- **Axios** – https://axios-http.com/
- **JWT-based protected routes**

### API Documentation
- **Postman Collection** – https://learning.postman.com/

---

## ✨ Features Implemented

### ✅ Authentication & Authorization
- User registration with **hashed passwords**
- User login with **JWT token**
- Role-based access control (**user, admin**)
- Secure protected routes

📚 Reference:  
- JWT Introduction: https://jwt.io/introduction

---

### ✅ Task Management (CRUD)
- Create task (authenticated user)
- Get tasks (user-specific)
- Delete task (**admin-only**)

📚 Reference:  
- HTTP Status Codes: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status

---

### ✅ Security Best Practices
- Password hashing using **bcrypt**
- JWT token authentication
- Environment variable configuration
- Role-based route protection

📚 Reference:  
- Express Security Best Practices: https://expressjs.com/en/advanced/best-practice-security.html

---

### ✅ Scalability
- API versioning (`/api/v1`)
- Modular folder structure
- Easy to extend for new modules

📚 Reference:  
- Twelve-Factor App Methodology: https://12factor.net/

---

## 📂 Project Structure

backend/
├── app.js
├── server.js
├── .env
├── routes/
│ ├── auth.routes.js
│ └── task.routes.js
├── models/
│ ├── User.js
│ └── Task.js
├── middleware/
│ └── auth.js
├── config/
│ └── db.js
├── README.md
└── package.json


## 🔐 API Endpoints

### 🔑 Authentication Routes

| Method | Endpoint | Description |
|------|---------|-------------|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Login user and return JWT token |

📚 Reference:  
- JWT Authentication: https://jwt.io/introduction

---

### 📝 Task Routes

| Method | Endpoint | Access |
|------|---------|--------|
| POST | `/api/v1/tasks` | Authenticated users |
| GET | `/api/v1/tasks` | Authenticated users |
| DELETE | `/api/v1/tasks/:id` | Admin only |

📌 **Authorization Header Required**
```http
Authorization: Bearer <JWT_TOKEN>



🚀 Getting Started
1️⃣ Clone Repository
git clone https://github.com/your-username/backend-task-manager.git
cd backend-task-manager

2️⃣ Install Dependencies
npm install

3️⃣ Run the Server
npm start


Server will run at:

http://localhost:5000