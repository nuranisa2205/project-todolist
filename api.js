const express = require('express');
const app = express();
app.use(express.json());

//data disimpan dalam array of object
let tasks = [
    //contoh data
    // {id: 1, title: "Belajar Node.js", completed: false}
];

// ===========================
// 1. CREATE TASK (POST /tasks)
app.post('/tasks', (req, res) => {
    const {title, completed } = req.body;

    const newTask = {
        id: tasks.length + 1,
        title: title,
        completed: completed || false
    };

    tasks.push(newTask);
    res.status(201).json({
        message: "Task created successfully",
        data: newTask
    });
});

// ===========================
// 2. READ ALL TASKS (GET /tasks)
app.get('/tasks', (req, res) => {
    res.json({
        message: "List of all tasks",
        data: tasks
    });
});

// ===========================
// 3. READ SINGLE TASK (GET /tasks/:id)
// ===========================
app.get('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (task) {
        return res.status(404).json({ message: "Task not found"});
    }

    res.json({ data: task });
});

// ===========================
// 4. UPDATE TASK (PUT /tasks/:id)
// ===========================
app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, completed } = req.body;

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
}

// update data
if (title !== undefined) task.title = title;
if (completed !== undefined) task.completed = completed;

res.json({
    message: "Task updated successfully",
    data: task
    });
});

// ===========================
// 5. DELETE TASK (DELETE /tasks/:id)
// ===========================
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    const deletedTask = tasks.splice(index, 1);

    res.json({
        message: "Task deleted successfully",
        data: deletedTask
    });
});

// ===========================
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});