const express = require('express');
const {
    getAllTodosController,
    createTodoController,
    updateTodoController,
    deleteTodoController
} = require('../controllers/todoController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Protected Routes
router.use(protect);

// GET ALL TODOS || GET
router.get('/all', getAllTodosController);

// CREATE TODO || POST
router.post('/create', createTodoController);

// UPDATE TODO || PUT
router.put('/update/:id', updateTodoController);

// DELETE TODO || DELETE
router.delete('/delete/:id', deleteTodoController);

module.exports = router;
