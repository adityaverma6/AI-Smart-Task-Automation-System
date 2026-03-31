const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  text: String,
  type: String, // reminder / summary / etc
  scheduledTime: Date,
  status: { type: String, default: "pending" }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);