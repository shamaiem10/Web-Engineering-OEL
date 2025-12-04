// src/components/TaskItem.js
import React, { useEffect, useState } from "react";

const TaskItem = ({ task, toggleTask, deleteTask }) => {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    if (!task.deadline) return;
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = task.deadline - now;
      if (diff <= 0) {
        setTimeLeft("Deadline passed");
        clearInterval(interval);
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [task.deadline]);

  return (
    <div
      className={`task-item ${task.completed ? "completed" : ""}`}
    >
      <span
        onClick={() => toggleTask(task.id)}
        style={{ flex: 1, cursor: "pointer" }}
      >
        {task.text}
        {task.deadline && (
          <small style={{ marginLeft: "10px", fontSize: "0.85rem", color: "#00d4ff" }}>
            ⏱ {timeLeft}
          </small>
        )}
      </span>

      {/* Status Icon */}
      <i className={`bi ${task.completed ? "bi-check-circle-fill" : "bi-circle"}`} style={{ marginRight: "10px" }} />

      {/* Delete Button */}
      <button
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation(); // prevent toggleTask when deleting
          deleteTask(task.id);
        }}
        title="Delete Task"
      >
        🗑️
      </button>
    </div>
  );
};

export default TaskItem;
