import React, { useState } from "react";
import { createTask } from "../services/api";
import VoiceInput from "./VoiceInput";

const TaskInput = ({ refresh }) => {
  const [text, setText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!text) return;

    setIsSubmitting(true);
    try {
      await createTask({ text });
      setText("");
      if (refresh) refresh();
    } catch (error) {
      console.error("Failed to create task", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card task-input-card glass-panel">
      <h3>✨ Add New Task with AI</h3>
      <form onSubmit={handleSubmit} className="input-group">
        <div className="input-wrapper">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Schedule a meeting for tomorrow at 10 AM..."
            className="modern-input"
            disabled={isSubmitting}
          />
          <VoiceInput setText={setText} />
        </div>
        <button type="submit" className="primary-btn" disabled={isSubmitting || !text.trim()}>
          {isSubmitting ? "🧠 Parsing..." : "Add Task"}
        </button>
      </form>
    </div>
  );
};

export default TaskInput;