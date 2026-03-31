import React from 'react';

const TaskList = ({ tasks }) => {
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
        {tasks.map((t) => (
          <div key={t._id} className="task-item">
            <div className="task-header">
              <strong className="task-title">{t.text}</strong>
              <span className={`badge ${t.type?.toLowerCase() || 'default'}`}>
                {t.type || 'Task'}
              </span>
            </div>
            <div className="task-body">
              <div className="status-indicator">
                <span className={`dot ${t.status === 'completed' ? 'green' : ''}`}></span>
                {t.status || 'Pending'}
              </div>
              {t.scheduledTime && (
                <div className="task-time">
                  🕒 {new Date(t.scheduledTime).toLocaleString()}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;