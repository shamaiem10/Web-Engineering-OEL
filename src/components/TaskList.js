// src/components/TaskList.js
import React, { useState } from "react";
import { BsPlusLg } from "react-icons/bs";
import TaskItem from "./TaskItem";
import { CATEGORIES } from "./Categories";

const TaskList = ({ tasks, addTask, toggleTask, deleteTask, selectedCategory }) => {
  const [input, setInput] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("personal");

  const handleAdd = () => {
    if (!input.trim()) return;
    addTask(input, date, category);
    setInput("");
    setDate("");
    setCategory("personal");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  // Filter tasks by selected category
  const filteredTasks = selectedCategory === "all" 
    ? tasks 
    : tasks.filter(task => task.category === selectedCategory);

  return (
    <div className="task-list">
      <div className="task-input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What needs to be done?"
          className="task-input"
        />
        
        <div className="task-input-row">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="task-category-select"
          >
            {CATEGORIES.filter(cat => cat.id !== "all").map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.emoji} {cat.name}
              </option>
            ))}
          </select>
          
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="task-date-input"
          />
          
          <button onClick={handleAdd} className="task-add-btn">
            <BsPlusLg className="btn-icon" />
            Add
          </button>
        </div>
      </div>

      <div className="tasks-container">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>
              {selectedCategory === "all" 
                ? "No tasks yet. Add one to get started! 🚀"
                : `No ${CATEGORIES.find(c => c.id === selectedCategory)?.name} tasks yet! 📝`}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;