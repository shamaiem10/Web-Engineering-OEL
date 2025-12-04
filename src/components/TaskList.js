import React, { useState } from "react";

const TaskList = ({ tasks, addTask, toggleTask, deleteTask, mode }) => {
  const [input, setInput] = useState("");
  const [date, setDate] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!input) return;
    addTask(input, date);
    setInput("");
    setDate("");
  };

  return (
    <div className="task-list">
      <form onSubmit={handleAdd}>
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Add a task..." />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      {tasks.map(task => (
        <div key={task.id} className={`task-item ${task.completed ? "completed" : ""}`}>
          <span onClick={() => toggleTask(task.id)}>{task.text}</span>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
