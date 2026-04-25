const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

// Config dotenv
dotenv.config();

// DB connection
connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Adjust for production
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

// Middlewares
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
}));
app.use(helmet({
    crossOriginResourcePolicy: false,
    crossOriginOpenerPolicy: false
})); 
app.use(express.json());
app.use(morgan('dev')); // Logging

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Routes
app.use('/api/v1/user', require('./routes/userRoute'));
app.use('/api/v1/todo', require('./routes/todoRoutes'));

// Socket.io connection
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('todo_update', (data) => {
        // Broadcast to others or specific rooms
        socket.broadcast.emit('todo_changed', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

// Health Check
app.get('/api/health', (req, res) => {
    const dbState = require('mongoose').connection.readyState;
    res.status(200).json({
        status: 'UP',
        database: dbState === 1 ? 'CONNECTED' : 'DISCONNECTED'
    });
});

// Home Route
app.get('/', (req, res) => {
    res.send('MERN Todo App API is Running');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error("GLOBAL ERROR:", err);
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

// Port
const PORT = process.env.PORT || 8000;

// Listen
server.listen(PORT, () => {
    console.log(`Node Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});