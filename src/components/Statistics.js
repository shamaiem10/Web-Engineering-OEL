import React, { useState } from "react";
import { BsGraphUp, BsCheckCircleFill, BsXCircleFill, BsCalendar3, BsFire, BsTrophy } from "react-icons/bs";

const Statistics = ({ tasks, streak, points }) => {
  const [view, setView] = useState("week"); // "week" or "month"

  // Calculate statistics
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.filter(t => !t.completed).length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Get best streak from localStorage
  const bestStreak = parseInt(localStorage.getItem("bestStreak") || "0");

  // Calculate tasks completed in last 7 days and 30 days
  const now = new Date().getTime();
  const sevenDaysAgo = now - (7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = now - (30 * 24 * 60 * 60 * 1000);

  const tasksLast7Days = tasks.filter(t => t.completed && t.id >= sevenDaysAgo).length;
  const tasksLast30Days = tasks.filter(t => t.completed && t.id >= thirtyDaysAgo).length;

  // Calculate average tasks per day
  const avgPerDay = view === "week" 
    ? (tasksLast7Days / 7).toFixed(1)
    : (tasksLast30Days / 30).toFixed(1);

  const displayTasks = view === "week" ? tasksLast7Days : tasksLast30Days;
  const periodLabel = view === "week" ? "This Week" : "This Month";

  return (
    <div className="statistics-panel">
      <div className="stats-header">
        <h3 className="panel-title">
          <BsGraphUp className="title-icon" />
          Statistics
        </h3>
        <div className="view-toggle">
          <button 
            className={`view-btn ${view === "week" ? "active" : ""}`}
            onClick={() => setView("week")}
          >
            Week
          </button>
          <button 
            className={`view-btn ${view === "month" ? "active" : ""}`}
            onClick={() => setView("month")}
          >
            Month
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {/* Completion Rate Circle */}
        <div className="stat-card completion-card">
          <div className="completion-circle">
            <svg viewBox="0 0 120 120" className="circle-svg">
              <circle
                cx="60"
                cy="60"
                r="54"
                className="circle-bg"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                className="circle-progress"
                style={{
                  strokeDasharray: `${2 * Math.PI * 54}`,
                  strokeDashoffset: `${2 * Math.PI * 54 * (1 - completionRate / 100)}`
                }}
              />
            </svg>
            <div className="circle-text">
              <div className="circle-percentage">{completionRate}%</div>
              <div className="circle-label">Complete</div>
            </div>
          </div>
        </div>

        {/* Tasks Summary */}
        <div className="stat-card">
          <div className="stat-item">
            <BsCheckCircleFill className="stat-icon completed-icon" />
            <div className="stat-info">
              <div className="stat-value">{completedTasks}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
          <div className="stat-item">
            <BsXCircleFill className="stat-icon pending-icon" />
            <div className="stat-info">
              <div className="stat-value">{pendingTasks}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>
        </div>

        {/* Period Stats */}
        <div className="stat-card period-card">
          <div className="period-header">
            <BsCalendar3 className="period-icon" />
            <span>{periodLabel}</span>
          </div>
          <div className="period-stats">
            <div className="period-stat">
              <div className="period-value">{displayTasks}</div>
              <div className="period-label">Tasks Done</div>
            </div>
            <div className="period-divider"></div>
            <div className="period-stat">
              <div className="period-value">{avgPerDay}</div>
              <div className="period-label">Avg/Day</div>
            </div>
          </div>
        </div>

        {/* Best Streak Card */}
        <div className="stat-card streak-card">
          <div className="streak-content">
            <div className="streak-icon-wrapper">
              <BsFire className="streak-icon-large" />
            </div>
            <div className="streak-info">
              <div className="streak-values">
                <div className="streak-current">
                  <div className="streak-num">{streak}</div>
                  <div className="streak-text">Current</div>
                </div>
                <div className="streak-divider"></div>
                <div className="streak-best">
                  <div className="streak-num best">{bestStreak}</div>
                  <div className="streak-text">Best</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Total Points */}
        <div className="stat-card points-card">
          <BsTrophy className="points-icon" />
          <div className="points-content">
            <div className="points-value">{points}</div>
            <div className="points-label">Total Points</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;