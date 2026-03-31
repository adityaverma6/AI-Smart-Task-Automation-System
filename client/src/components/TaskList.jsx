import React, { useState } from 'react';
import { updateTask, deleteTask } from '../services/api';

const TaskList = ({ tasks, refresh }) => {
  const [processingId, setProcessingId] = useState(null);

  const toggleTaskStatus = async (task) => {
    setProcessingId(task._id);
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      await updateTask(task._id, { status: newStatus });
      if (refresh) refresh();
    } catch (error) {
      console.error("Failed to update status", error);
    } finally {
      setProcessingId(null);
    }
  };

  const removeTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    setProcessingId(id);
    try {
      await deleteTask(id);
      if (refresh) refresh();
    } catch (error) {
      console.error("Failed to delete task", error);
    } finally {
      setProcessingId(null);
    }
  };

  if (!tasks || tasks.length === 0) {
    return (
      <div className="card task-list-card glass-panel empty-state">
        <span className="empty-icon">✨</span>
        <p>No tasks yet. You're all caught up!</p>
      </div>
    );
  }

  return (
    <div className="card task-list-card glass-panel">
      <div className="card-header" style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem'}}>
        <span className="icon" style={{fontSize: '1.2rem'}}>📋</span>
        <h3 style={{marginBottom: 0}}>Your Tasks</h3>
      </div>

      <div className="tasks-grid">
        {tasks.map((t) => {
          const isCompleted = t.status === 'completed';
          const priorityClass = t.priority ? `priority-${t.priority}` : 'priority-medium';
          
          return (
            <div key={t._id} className={`task-item ${priorityClass} ${isCompleted ? 'completed' : ''}`} style={{ opacity: processingId === t._id ? 0.6 : 1 }}>
              
              <div className="task-checkbox-wrap">
                <input 
                  type="checkbox" 
                  className="task-checkbox" 
                  checked={isCompleted} 
                  onChange={() => toggleTaskStatus(t)}
                  disabled={processingId === t._id}
                />
              </div>

              <div className="task-content">
                <div className="task-header">
                  <strong className="task-title">{t.text}</strong>
                  <div className="badges-group">
                    {t.priority && (
                       <span className={`badge priority-${t.priority}`}>
                         {t.priority}
                       </span>
                    )}
                    <span className="badge" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
                      {t.type || 'Task'}
                    </span>
                  </div>
                </div>
                
                <div className="task-body">
                  <div className="status-indicator">
                    <span className={`dot ${isCompleted ? 'green' : ''}`}></span>
                    {t.status || 'Pending'}
                  </div>
                  {t.scheduledTime && (
                    <div className="task-time">
                      🕒 {new Date(t.scheduledTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                    </div>
                  )}
                </div>
              </div>
              
              <button 
                className="delete-btn" 
                onClick={() => removeTask(t._id)}
                disabled={processingId === t._id}
                title="Delete this task"
              >
                🗑️
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TaskList;