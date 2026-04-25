# 🚀 TaskFlow: High-Performance MERN Todo Application

**TaskFlow** is a production-ready, full-stack To-Do List application built with the MERN stack (MongoDB, Express, React, Node.js). It features a modern, responsive UI with advanced task management capabilities, real-time updates (Socket.io), and secure JWT authentication.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![React](https://img.shields.io/badge/React-18.x-blue)
![Node](https://img.shields.io/badge/Node-18.x-green)

---

## ✨ Key Features

-   **🔐 Secure Authentication**: JWT-based authentication with bcrypt password hashing and protected routes.
-   **📝 Advanced Task Management**: Complete CRUD operations with title, description, priority, category, and due dates.
-   **🔍 Powerful Search & Filters**: Instant full-text search, priority filtering, and multi-factor sorting (Newest, Oldest, Due Date).
-   **🌓 Dark/Light Mode**: Premium UI with a dynamic theme toggle and state persistence.
-   **📱 Fully Responsive**: Optimized for Mobile, Tablet, and Desktop using a modern custom CSS design system.
-   **🌐 Real-time Synchronization**: Integrated Socket.io for live updates.
-   **🛡️ Security First**: Implemented Helmet for security headers, rate limiting, and defensive input validation.
-   **🐳 Dockerized**: Containerized with Multi-stage Docker builds for seamless deployment.

---

## 🛠️ Tech Stack

-   **Frontend**: React.js (Vite), Redux Toolkit, Lucide React, Axios.
-   **Backend**: Node.js, Express.js.
-   **Database**: MongoDB (Mongoose).
-   **Real-time**: Socket.io.
-   **DevOps**: Docker, Docker Compose.

---

## 🚀 Getting Started

### 1. Prerequisites
-   Node.js (v18+)
-   MongoDB Atlas account
-   Docker (Optional, for containerization)

### 2. Environment Setup
Create a `.env` file in the root directory:
```env
PORT=8000
MONGO_URL=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_key
NODE_ENV=development
```

### 3. Local Installation

#### Backend
```bash
# Install dependencies
npm install

# Start the server
npm start
```

#### Frontend
```bash
cd client
# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Running with Docker
```bash
# Build and start all containers
docker-compose up --build
```
*Frontend will be available at `http://localhost:3000`*
*Backend will be available at `http://localhost:8000`*

---

## 🏗️ Project Structure

```text
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page views
│   │   ├── store/       # Redux slices
│   │   └── services/    # API & global logic
├── config/              # DB connection config
├── controllers/         # Business logic
├── models/              # Mongoose schemas
├── routes/              # API endpoints
├── middleware/          # Auth & security logic
└── server.js            # Entry point
```

---

## 📡 API Endpoints

### Auth
- `POST /api/v1/user/register` - Create a new account
- `POST /api/v1/user/login` - Authenticate user
- `GET /api/v1/user/profile` - Get current user (Protected)

### Tasks (Protected)
- `GET /api/v1/todo/all` - Get all tasks (supports search/filters)
- `POST /api/v1/todo/create` - Add new task
- `PUT /api/v1/todo/update/:id` - Update existing task
- `DELETE /api/v1/todo/delete/:id` - Remove task

---

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License
This project is licensed under the ISC License.
