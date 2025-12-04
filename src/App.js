import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import ScoreBoard from "./components/ScoreBoard";
import FocusTimer from "./components/FocusTimer";
import DailyStreak from "./components/DailyStreak";
import Confetti from "react-confetti";
import Howler from "react-howler";
import "./App.css";

import bubbleSound from "./sounds/bubble.mp3";
import badgeSound from "./sounds/badge.mp3";
import streakSound from "./sounds/streak.mp3";

function App() {
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || []);
  const [points, setPoints] = useState(JSON.parse(localStorage.getItem("points")) || 0);
  const [badges, setBadges] = useState(JSON.parse(localStorage.getItem("badges")) || []);
  const [streak, setStreak] = useState(JSON.parse(localStorage.getItem("streak")) || 0);
  const [mode, setMode] = useState(localStorage.getItem("mode") || "day");
  const [showConfetti, setShowConfetti] = useState(false);
  const [playSound, setPlaySound] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("points", JSON.stringify(points));
    localStorage.setItem("badges", JSON.stringify(badges));
    localStorage.setItem("streak", JSON.stringify(streak));
    localStorage.setItem("mode", mode);
  }, [tasks, points, badges, streak, mode]);

  const addTask = (text, deadline = null) => {
    const newTask = { id: Date.now(), text, completed: false, deadline };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          if (!task.completed) {
            const newPoints = points + 10;
            setPoints(newPoints);
            checkBadge(newPoints);
            setShowConfetti(true);
            setPlaySound(bubbleSound);
            setTimeout(() => setShowConfetti(false), 3000);
          }
          return { ...task, completed: !task.completed };
        }
        return task;
      })
    );
    updateStreak();
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    setPlaySound(bubbleSound);
  };

  const checkBadge = (currentPoints) => {
    let newBadge = null;
    if (currentPoints >= 50 && !badges.includes("Starfish")) newBadge = "Starfish";
    if (currentPoints >= 100 && !badges.includes("Pearl")) newBadge = "Pearl";
    if (currentPoints >= 200 && !badges.includes("Coral")) newBadge = "Coral";
    if (newBadge) {
      setBadges([...badges, newBadge]);
      setPlaySound(badgeSound);
    }
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastCompleted = localStorage.getItem("lastCompleted");
    if (lastCompleted === today) return;
    const newStreak = streak + 1;
    setStreak(newStreak);
    localStorage.setItem("lastCompleted", today);
    setPlaySound(streakSound);
  };

  // Mode toggle function
  const toggleMode = () => setMode(mode === "day" ? "night" : "day");

  return (
    <div className={`App ${mode}`}>
      {showConfetti && <Confetti />}
      {playSound && <Howler src={playSound} playing={true} />}

      {/* Header */}
      <Header points={points} />

      {/* Mode Toggle Button */}
      <div className="mode-toggle">
        <button onClick={toggleMode}>
          {mode === "day" ? "Switch to Night Mode" : "Switch to Day Mode"}
        </button>
      </div>

      {/* Main Layout */}
      <div className="main-container">
        <TaskList
          tasks={tasks}
          addTask={addTask}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          mode={mode}
        />
        <div className="side-panel">
          <ScoreBoard points={points} badges={badges} />
          <DailyStreak streak={streak} />
          <FocusTimer />
        </div>
      </div>
    </div>
  );
}

export default App;
