
import express from 'express';

const app = express();
const PORT = 4000;

// Middleware
app.use(express.json());

// Sample tasks
let tasks = [
  {
    id: 1,
    title: 'Learn Express.js',
    completed: false
  },
  {
    id: 2,
    title: 'Build REST API',
    completed: false
  },
  {
    id: 3,
    title: 'Practice React',
    completed: false
  }
];

// 1. GET /tasks - Retrieve all tasks
app.get('/tasks', (req, res) => {
  res.status(200).json({
    message: 'All tasks retrieved successfully',
    tasks: tasks
  });
});

// 2. GET /tasks/:id - Retrieve a specific task
app.get('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  res.status(200).json(task);
});

// 3. POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
  const { title, completed = false } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({
      message: 'Task title is required'
    });
  }

  if (typeof completed !== 'boolean') {
    return res.status(400).json({
      message: 'Completed must be true or false'
    });
  }

  const newTask = {
    id: tasks.length
      ? Math.max(...tasks.map(task => task.id)) + 1
      : 1,
    title: title.trim(),
    completed
  };

  tasks.push(newTask);

  res.status(201).json({
    message: 'Task created successfully',
    task: newTask
  });
});

// 4. PUT /tasks/:id - Update an entire task
app.put('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  const { title, completed } = req.body;

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  if (
    typeof title !== 'string' ||
    !title.trim() ||
    typeof completed !== 'boolean'
  ) {
    return res.status(400).json({
      message: 'Provide a valid title and completed status'
    });
  }

  tasks[taskIndex] = {
    id,
    title: title.trim(),
    completed
  };

  res.status(200).json({
    message: 'Task updated successfully',
    task: tasks[taskIndex]
  });
});

// 5. PATCH /tasks/:id - Update part of a task
app.patch('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  const { title, completed } = req.body;

  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({
      message: 'Provide at least one field to update'
    });
  }

  if (
    title !== undefined &&
    (typeof title !== 'string' || !title.trim())
  ) {
    return res.status(400).json({
      message: 'Title must be a non-empty string'
    });
  }

  if (
    completed !== undefined &&
    typeof completed !== 'boolean'
  ) {
    return res.status(400).json({
      message: 'Completed must be true or false'
    });
  }

  if (title !== undefined) task.title = title.trim();
  if (completed !== undefined) task.completed = completed;

  res.status(200).json({
    message: 'Task partially updated successfully',
    task: task
  });
});

// 6. DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  res.status(200).json({
    message: 'Task deleted successfully',
    task: deletedTask
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
