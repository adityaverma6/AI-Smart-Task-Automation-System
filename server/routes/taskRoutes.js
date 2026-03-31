const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// Create task
router.post("/", async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

// Get all tasks
router.get("/", async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

module.exports = router;
const parseTask = require("../utils/aiParser");

router.post("/", async (req, res) => {
  const { text } = req.body;

  const parsed = parseTask(text);

  const task = await Task.create({
    text,
    type: parsed.type
  });

  res.json(task);
});
const analyzeTask = require("../utils/aiService");

router.post("/", async (req, res) => {
  const { text } = req.body;

  const aiResult = await analyzeTask(text);

  const task = await Task.create({
    text: aiResult.task,
    type: aiResult.type,
    scheduledTime: aiResult.time
  });

  res.json(task);
});
const analyzeTask = require("../utils/aiService");

router.post("/", async (req, res) => {
  const { text } = req.body;

  let aiResult;

  try {
    aiResult = await analyzeTask(text);
  } catch (err) {
    aiResult = { type: "general", task: text, time: null };
  }

  const task = await Task.create({
    text: aiResult.task,
    type: aiResult.type,
    scheduledTime: aiResult.time
  });

  res.json(task);
});