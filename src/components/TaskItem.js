// src/components/TaskItem.js
import React, { useState, useEffect } from "react";
import { BsCircle, BsCheckCircleFill, BsTrash3 } from "react-icons/bs";
import { CATEGORIES } from "./Categories";

const TaskItem = ({ task, toggleTask, deleteTask }) => {
  const [timeLeft, setTimeLeft] = useState("");
  const [isOverdue, setIsOverdue] = useState(false);

  useEffect(() => {
    if (!task.deadline) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = task.deadline - now;

      if (diff <= 0) {
        setTimeLeft("Overdue");
        setIsOverdue(true);
        clearInterval(interval);
      } else {
        setIsOverdue(false);
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        if (hours < 24) {
          setTimeLeft(`${hours}h ${minutes}m left`);
        } else {
          const days = Math.floor(hours / 24);
          setTimeLeft(`${days}d ${hours % 24}h left`);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [task.deadline]);

  const category = CATEGORIES.find(cat => cat.id === task.category) || CATEGORIES[1];

  return (
    <div className={`task-item ${task.completed ? "completed" : ""} ${isOverdue && !task.completed ? "overdue-item" : ""}`}>
      <button
        onClick={() => toggleTask(task.id)}
        className="task-check-btn"
      >
        {task.completed ? (
          <BsCheckCircleFill className="check-icon completed" />
        ) : (
          <BsCircle className="check-icon" />
        )}
      </button>

      <div className="task-content">
        <div className="task-header">
          <p className="task-text">{task.text}</p>
          <span 
            className="task-category-badge"
            style={{ backgroundColor: category.color }}
          >
            {category.emoji} {category.name}
          </span>
        </div>
        {task.deadline && (
          <p className={`task-deadline ${isOverdue ? "overdue" : ""}`}>
            ⏱ {timeLeft}
          </p>
        )}
      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="task-delete-btn"
      >
        <BsTrash3 />
      </button>
    </div>
  );
};

export default TaskItem;