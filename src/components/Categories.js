// src/components/Categories.js
import React from "react";

export const CATEGORIES = [
  { id: "all", name: "All Tasks", color: "#a855f7", emoji: "📋" },
  { id: "work", name: "Work", color: "#3b82f6", emoji: "💼" },
  { id: "personal", name: "Personal", color: "#ec4899", emoji: "👤" },
  { id: "shopping", name: "Shopping", color: "#10b981", emoji: "🛒" },
  { id: "health", name: "Health", color: "#f59e0b", emoji: "💪" },
  { id: "study", name: "Study", color: "#8b5cf6", emoji: "📚" },
  { id: "home", name: "Home", color: "#06b6d4", emoji: "🏠" },
];

const Categories = ({ selectedCategory, onSelectCategory, taskCounts }) => {
  return (
    <div className="categories-container">
      <h3 className="categories-title">Categories</h3>
      <div className="categories-list">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            className={`category-item ${selectedCategory === category.id ? "active" : ""}`}
            onClick={() => onSelectCategory(category.id)}
            style={{
              "--category-color": category.color,
            }}
          >
            <span className="category-emoji">{category.emoji}</span>
            <span className="category-name">{category.name}</span>
            <span className="category-count">
              {taskCounts[category.id] || 0}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Categories;