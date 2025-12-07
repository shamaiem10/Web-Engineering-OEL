// src/components/OverdueAlert.js
import React, { useState, useEffect } from "react";
import { BsExclamationTriangle, BsX } from "react-icons/bs";

const OverdueAlert = ({ tasks, onGoToTask }) => {
  const [overdueTasks, setOverdueTasks] = useState([]);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const now = new Date().getTime();
    const overdue = tasks.filter(
      (task) => !task.completed && task.deadline && task.deadline < now
    );
    setOverdueTasks(overdue);
    
    // Reset dismissed state when overdue tasks change
    if (overdue.length > 0) {
      setDismissed(false);
    }
  }, [tasks]);

  if (overdueTasks.length === 0 || dismissed) {
    return null;
  }

  return (
    <div className="overdue-alert">
      <div className="overdue-alert-content">
        <div className="overdue-alert-icon">
          <BsExclamationTriangle />
        </div>
        <div className="overdue-alert-text">
          <h4 className="overdue-alert-title">
            {overdueTasks.length} {overdueTasks.length === 1 ? "Task" : "Tasks"} Overdue!
          </h4>
          <p className="overdue-alert-subtitle">
            {overdueTasks.length === 1 
              ? "You have 1 task past its deadline" 
              : `You have ${overdueTasks.length} tasks past their deadlines`}
          </p>
        </div>
        <button 
          className="overdue-alert-close"
          onClick={() => setDismissed(true)}
        >
          <BsX />
        </button>
      </div>
      <div className="overdue-tasks-list">
        {overdueTasks.slice(0, 3).map((task) => (
          <div key={task.id} className="overdue-task-item">
            <span className="overdue-task-text">{task.text}</span>
            <button 
              className="overdue-task-btn"
              onClick={() => {
                setDismissed(true);
                onGoToTask(task.id);
              }}
            >
              View
            </button>
          </div>
        ))}
        {overdueTasks.length > 3 && (
          <div className="overdue-more">
            +{overdueTasks.length - 3} more overdue tasks
          </div>
        )}
      </div>
    </div>
  );
};

export default OverdueAlert;