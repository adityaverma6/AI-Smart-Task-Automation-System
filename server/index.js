const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cron = require("node-cron");
const Task = require("./models/Task");
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/ai-automation")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(5000, () => console.log("Server running on port 5000"));
const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);
const cron = require("node-cron");
const Task = require("./models/Task");

cron.schedule("* * * * *", async () => {
  const now = new Date();

  const tasks = await Task.find({
    scheduledTime: { $lte: now },
    status: "pending"
  });

  tasks.forEach(async (task) => {
    console.log("Executing:", task.text);

    task.status = "done";
    await task.save();
  });
});
cron.schedule("* * * * *", async () => {
  const now = new Date();

  const tasks = await Task.find({
    scheduledTime: { $lte: now },
    status: "pending"
  });

  for (let task of tasks) {
    console.log("🔔 Reminder:", task.text);

    task.status = "done";
    await task.save();
  }
});
const uploadRoutes = require("./routes/uploadRoutes");
app.use("/api/upload", uploadRoutes);