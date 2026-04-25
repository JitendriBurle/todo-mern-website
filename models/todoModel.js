const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'title is required'],
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    completed: {
        type: Boolean,
        default: false
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        default: 'medium'
    },
    category: {
        type: String,
        default: 'general'
    },
    dueDate: {
        type: Date
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'user reference is required']
    }
}, { timestamps: true });

// Indexing for faster searches/filters
todoSchema.index({ user: 1, completed: 1, priority: 1 });
todoSchema.index({ title: 'text', description: 'text' });

const todoModel = mongoose.model('Todo', todoSchema);
module.exports = todoModel;
