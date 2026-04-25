const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB connected: ${connect.connection.host}`);
    } catch (error) {
        console.error('CRITICAL DATABASE ERROR:', error.message);
        console.log('Server will continue to run but DB features will fail. Please check your MONGO_URL and IP whitelisting.');
        // Don't exit(1), let health checks show the failure
    }
};

module.exports = connectDB;