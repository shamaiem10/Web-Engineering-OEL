import React, { useState, useEffect } from "react";
import { BsMoon, BsSun } from "react-icons/bs";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import ScoreBoard from "./components/ScoreBoard";
import FocusTimer from "./components/FocusTimer";
import DailyStreak from "./components/DailyStreak";
import Statistics from "./components/Statistics";
import Categories from "./components/Categories";
import OverdueAlert from "./components/OverdueAlert";
import "./App.css";

const TITLES = [
  { points: 0, title: "Novice Chameleon" },
  { points: 50, title: "Rising Star" },
  { points: 100, title: "Ocean Explorer" },
  { points: 200, title: "Coral Guardian" },
  { points: 350, title: "Bubble Master" },
  { points: 500, title: "Chameleon Legend" },
];

// Safe localStorage helper
const getFromStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

function App() {
  const [tasks, setTasks] = useState(() => getFromStorage("tasks", []));
  const [points, setPoints] = useState(() => getFromStorage("points", 0));
  const [streak, setStreak] = useState(() => getFromStorage("streak", 0));
  const [mode, setMode] = useState(() => localStorage.getItem("mode") || "day");
  const [title, setTitle] = useState(() => localStorage.getItem("title") || "Novice Chameleon");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
      localStorage.setItem("points", JSON.stringify(points));
      localStorage.setItem("streak", JSON.stringify(streak));
      localStorage.setItem("mode", mode);
      localStorage.setItem("title", title);
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  }, [tasks, points, streak, mode, title]);

  // Update best streak tracking
  useEffect(() => {
    const bestStreak = parseInt(localStorage.getItem("bestStreak") || "0");
    if (streak > bestStreak) {
      localStorage.setItem("bestStreak", streak.toString());
    }
  }, [streak]);

  const updateTitle = (currentPoints) => {
    const newTitle = TITLES.filter(t => currentPoints >= t.points).pop();
    if (newTitle && newTitle.title !== title) {
      return newTitle.title;
    }
    return title;
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastCompleted = localStorage.getItem("lastCompleted");
    if (lastCompleted === today) return;
    const newStreak = streak + 1;
    setStreak(newStreak);
    localStorage.setItem("lastCompleted", today);
  };

  const addTask = (text, deadline = null, category = "personal") => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      deadline: deadline ? new Date(deadline).getTime() : null,
      category: category
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        if (!task.completed) {
          const newPoints = points + 10;
          setPoints(newPoints);
          setTitle(updateTitle(newPoints));
          updateStreak();
        }
        return { ...task, completed: !task.completed };
      }
      return task;
    }));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleMode = () => {
    setMode(prev => prev === "day" ? "night" : "day");
  };

  const handleGoToTask = (taskId) => {
    // Scroll to task or highlight it
    const taskElement = document.getElementById(`task-${taskId}`);
    if (taskElement) {
      taskElement.scrollIntoView({ behavior: "smooth", block: "center" });
      taskElement.classList.add("highlight-task");
      setTimeout(() => taskElement.classList.remove("highlight-task"), 2000);
    }
  };

  // Calculate task counts per category
  const getTaskCounts = () => {
    const counts = { all: tasks.filter(t => !t.completed).length };
    tasks.forEach(task => {
      if (!task.completed) {
        counts[task.category] = (counts[task.category] || 0) + 1;
      }
    });
    return counts;
  };

  return (
    <div className={`app ${mode}`}>
      <div className="app-container">
        <Header points={points} title={title} />

        <div className="mode-toggle-section">
          <button onClick={toggleMode} className="mode-toggle-btn">
            {mode === "day" ? (
              <>
                <BsMoon className="icon" />
                Switch to Night Mode
              </>
            ) : (
              <>
                <BsSun className="icon" />
                Switch to Day Mode
              </>
            )}
          </button>
        </div>

        <OverdueAlert tasks={tasks} onGoToTask={handleGoToTask} />

        <div className="dashboard">
          <div className="main-panel">
            <Categories 
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              taskCounts={getTaskCounts()}
            />
            <TaskList
              tasks={tasks}
              addTask={addTask}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
              selectedCategory={selectedCategory}
            />
          </div>

          <div className="sidebar">
            <div className="sidebar-top-row">
              <ScoreBoard points={points} title={title} />
              <DailyStreak streak={streak} />
            </div>
            <Statistics tasks={tasks} streak={streak} points={points} />
            <FocusTimer />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;