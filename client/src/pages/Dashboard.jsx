import React, { useEffect, useState } from "react";
import { getTasks } from "../services/api";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import FileUpload from "../components/FileUpload";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      // Ensure we always have an array even if api fails awkwardly
      setTasks(res.data || []);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Compute stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="dashboard-layout">
      <div className="dashboard-sidebar">
        <div className="brand">
          <div className="logo"></div>
          <h2>AI TaskMaster</h2>
        </div>
        <nav className="nav-menu">
           <div className="nav-item active">Dashboard</div>
           <div className="nav-item">Calendar</div>
           <div className="nav-item">Settings</div>
        </nav>
        <div className="sidebar-bottom">
          <FileUpload refresh={fetchTasks} />
        </div>
      </div>
      
      <main className="dashboard-main">
        <header className="main-header">
          <div>
            <h1>Overview</h1>
            <p className="subtitle">Let AI organize your day efficiently.</p>
          </div>
          <div className="user-profile">
            <img src="https://ui-avatars.com/api/?name=User&background=6366f1&color=fff" alt="User" />
          </div>
        </header>
        
        <div className="content-grid">
          <div className="main-column">
            <TaskInput refresh={fetchTasks} />
            {loading ? (
              <div className="loading-spinner">Loading tasks...</div>
            ) : (
              <TaskList tasks={tasks} refresh={fetchTasks} />
            )}
          </div>
          <div className="side-column">
             <div className="stats-card glass-panel card">
                <h3>Today's Progress</h3>
                <div 
                  className="progress-circle" 
                  style={{ background: `conic-gradient(var(--accent-color) ${progressPercent}%, rgba(255,255,255,0.1) ${progressPercent}%)` }}
                >
                   <span>{progressPercent}%</span>
                </div>
                <p>{totalTasks} total tasks</p>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;