# TaskFlow - Production-Ready MERN Todo App

TaskFlow is a high-performance, secure, and modern To-Do list application built with the MERN stack. Designed with production engineering practices, it features full JWT authentication, advanced task management, and a premium UI.

## 🚀 Features

### Core Implementation
- **Full CRUD**: Create, read, update, and delete tasks with instant UI updates.
- **Advanced Task Model**: Priority levels (High, Medium, Low), Categories, and Due Dates.
- **Authentication**: Secure JWT-based login and registration with password hashing (bcrypt).
- **Protected Routes**: Middleware-secured API endpoints and client-side route guards.

### Advanced Capabilities
- **Smart Filtering**: Filter by completion status, priority, or category.
- **Global Search**: Full-text search across titles and descriptions.
- **Dynamic Sorting**: Sort by newest, oldest, due date, or priority.
- **Real-time Engine**: Socket.io integration for instant data synchronization.
- **Responsive Design**: Premium UI optimized for Mobile, Tablet, and Desktop.
- **State Management**: Redux Toolkit for predictable state transitions.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Redux Toolkit, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), Socket.io.
- **Security**: JWT, Helmet, XSS-Clean, Express Rate Limit, BcryptJS.
- **DevOps**: Docker, Docker Compose, Multi-stage builds.

## 📦 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/JitendriBurle/todo-mern-website.git
   cd todo-mern-website
   ```

2. **Backend Setup**
   ```bash
   npm install
   # Create .env file with MONGO_URL and JWT_SECRET
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd client
   npm install
   npm run dev
   ```

### Running with Docker

```bash
docker-compose up --build
```
The app will be available at `http://localhost:3000` and the API at `http://localhost:8000`.

## 🏗️ Architecture

The project follows a modular **MVC (Model-View-Controller)** pattern on the backend for scalability.
- `models/`: Mongoose schemas with indexing for performance.
- `controllers/`: Business logic separated from routes.
- `middleware/`: Authentication and security guards.
- `routes/`: RESTful API endpoint definitions.

## 🔒 Security Features
- **Input Sanitization**: Using `xss-clean` to prevent malicious scripts.
- **Rate Limiting**: Throttling requests to prevent brute-force attacks.
- **Security Headers**: `helmet` integration for HTTP header security.
- **Password Hashing**: `bcryptjs` with salt rounds.

## 📄 License
ISC
