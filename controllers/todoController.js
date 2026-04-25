const todoModel = require('../models/todoModel');

// GET ALL TODOS (with Search, Filter, Sort, Pagination)
exports.getAllTodosController = async (req, res) => {
    try {
        const { search, completed, priority, category, sort, page = 1, limit = 10 } = req.query;
        
        let query = { user: req.user._id };

        // Search by text (title or description)
        if (search) {
            query.$text = { $search: search };
        }

        // Filtering
        if (completed !== undefined && completed !== 'all') {
            query.completed = completed === 'true';
        }
        if (priority) {
            query.priority = priority;
        }
        if (category) {
            query.category = category;
        }

        // Sorting
        let sortQuery = { createdAt: -1 }; // Default: Newest first
        if (sort === 'oldest') {
            sortQuery = { createdAt: 1 };
        } else if (sort === 'priority-asc') {
            sortQuery = { priority: 1 };
        } else if (sort === 'priority-desc') {
            sortQuery = { priority: -1 };
        } else if (sort === 'dueDate') {
            sortQuery = { dueDate: 1 };
        }

        const skip = (page - 1) * limit;

        const todos = await todoModel.find(query)
            .sort(sortQuery)
            .skip(skip)
            .limit(Number(limit));

        const total = await todoModel.countDocuments(query);

        res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            total,
            page: Number(page),
            pages: Math.ceil(total / limit),
            todos
        });
    } catch (error) {
        console.error("GET TODOS ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Error in getting todos",
            error: error.message
        });
    }
};

// CREATE TODO
exports.createTodoController = async (req, res) => {
    try {
        const { title, description, priority, category, dueDate } = req.body;
        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Title is required"
            });
        }
        
        const newTodo = new todoModel({ 
            title, 
            description: description || "",
            priority: priority || "medium", 
            category: category || "general", 
            dueDate,
            user: req.user._id 
        });
        
        await newTodo.save();
        
        res.status(201).json({
            success: true,
            message: "Todo created successfully",
            todo: newTodo
        });
    } catch (error) {
        console.error("CREATE TODO ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Error in creating todo",
            error: error.message
        });
    }
};

// UPDATE TODO
exports.updateTodoController = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await todoModel.findOne({ _id: id, user: req.user._id });
        
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        const updatedTodo = await todoModel.findByIdAndUpdate(
            id, 
            { ...req.body }, 
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            todo: updatedTodo
        });
    } catch (error) {
        console.error("UPDATE TODO ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Error in updating todo",
            error: error.message
        });
    }
};

// DELETE TODO
exports.deleteTodoController = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await todoModel.findOneAndDelete({ _id: id, user: req.user._id });
        
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Todo deleted successfully"
        });
    } catch (error) {
        console.error("DELETE TODO ERROR:", error);
        res.status(500).json({
            success: false,
            message: "Error in deleting todo",
            error: error.message
        });
    }
};
