import express from "express"
const app = express();

app.use(express.json());

const PORT = 3000;

const task =[
    { id:1, title:"learn Node.js", status:"completed"},
    { id:2, title:"learn Node.js", status:"pending"},
    { id:3, title:"learn Node.js", status:"in progress"},

]

app.get("/", (req, res) => {
    res.status(200).send("Task API is running. Try /task");
});

//retrieve all tasks
app.get("/task", (req, res) => {
   res.status(200).json(task);

});


app.get("/task/:id",(req, res) => {

    const id = Number(req.params.id);
    const foundTask = task.find(item => item.id === id);

    if (!foundTask) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(foundTask);

});

app.post("/task", (req, res) => {
    const { title, status } = req.body || {};

    if (typeof title !== "string" || !title.trim() ||
        typeof status !== "string" || !status.trim()) {
        return res.status(400).json({ message: "title and status are required" });
    }

    const newTask = {
        id: task.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1,
        title,
        status
    };

    task.push(newTask);
    res.status(201).json(newTask);
});

app.put("/task/:id", (req, res) => {
    const id = Number(req.params.id);
    const foundTask = task.find(item => item.id === id);

    if (!foundTask) {
        return res.status(404).json({ message: "Task not found" });
    }

    const { title, status } = req.body || {};
    if (typeof title !== "string" || !title.trim() ||
        typeof status !== "string" || !status.trim()) {
        return res.status(400).json({ message: "title and status are required" });
    }

    foundTask.title = title;
    foundTask.status = status;
    res.status(200).json(foundTask);
});

app.patch("/task/:id", (req, res) => {
    const id = Number(req.params.id);
    const foundTask = task.find(item => item.id === id);

    if (!foundTask) {
        return res.status(404).json({ message: "Task not found" });
    }

    const updates = req.body;
    const fields = updates && typeof updates === "object" && !Array.isArray(updates)
        ? Object.keys(updates)
        : [];
    const validUpdates = fields.length > 0 &&
        fields.every(field => field === "title" || field === "status") &&
        fields.every(field => typeof updates[field] === "string" && updates[field].trim());

    if (!validUpdates) {
        return res.status(400).json({ message: "Provide a non-empty title and/or status" });
    }

    Object.assign(foundTask, updates);
    res.status(200).json(foundTask);
});





app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);





})