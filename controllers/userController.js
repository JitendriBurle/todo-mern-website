const userModel = require('../models/userModel');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    try {
        const secret = process.env.JWT_SECRET || 'fallback_secret';
        return jwt.sign({ id: id.toString() }, secret, {
            expiresIn: '30d'
        });
    } catch (err) {
        console.error("JWT SIGN ERROR:", err);
        throw new Error("Token generation failed");
    }
};

// Register
exports.registerController = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Username, email and password are required"
            });
        }

        // Check DB connection
        const dbState = require('mongoose').connection.readyState;
        if (dbState !== 1) {
             console.error("Database not connected. State:", dbState);
             return res.status(500).json({
                success: false,
                message: "Database connection is not ready"
            });
        }

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }

        const user = await userModel.create({ username, email, password });

        if (user) {
            const token = generateToken(user._id);
            return res.status(201).json({
                success: true,
                message: "Registration successful",
                user: {
                    _id: user._id,
                    username: user.username,
                    email: user.email,
                    token
                }
            });
        } else {
            throw new Error("User creation failed");
        }
    } catch (error) {
        console.error("CRITICAL REGISTER ERROR:", error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during registration',
            error: error.message
        });
    }
};

// Login
exports.loginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
             return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const token = generateToken(user._id);
        res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                token
            }
        });
    } catch (error) {
        console.error("CRITICAL LOGIN ERROR:", error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during login',
            error: error.message
        });
    }
};

// Get profile
exports.getProfileController = async (req, res) => {
    try {
        const user = await userModel.findById(req.user._id).select('-password');
        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching profile',
            error: error.message
        });
    }
};