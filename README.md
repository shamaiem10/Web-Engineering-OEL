# 📝 Todoodle - Dual-Mode Task Manager

A beautiful and feature-rich task management application that adapts to your productivity style. Switch between a **minimalistic day mode** for focused work or a **gamified night mode** for an engaging, achievement-driven experience.

![React](https://img.shields.io/badge/React-19.2.1-61DAFB?logo=react)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Two Modes](#two-modes)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Features in Detail](#features-in-detail)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**Todoodle** is a modern, React-based task manager that offers two distinct experiences:

- **🌞 Day Mode (Minimalistic)**: Clean, distraction-free interface perfect for focused productivity
- **🌙 Night Mode (Gamified)**: Engaging experience with points, streaks, achievements, and visual rewards

All your tasks, progress, and settings are automatically saved to your browser's local storage, so you never lose your data.

---

## ✨ Features

### Core Task Management
- ✅ **Add, complete, and delete tasks** with an intuitive interface
- 📅 **Deadline management** with datetime picker
- 🏷️ **Category organization** (Work, Personal, Shopping, Health, Study, Home)
- 🔍 **Category filtering** to focus on specific task types
- ⚠️ **Overdue task alerts** with quick navigation
- 💾 **Automatic local storage** - your data persists across sessions

### Gamification (Night Mode)
- 🏆 **Points system** - Earn 10 points for each completed task
- 🔥 **Daily streak tracking** - Build consistency with consecutive day completion
- 🎖️ **Title progression** - Unlock new titles as you level up:
  - Novice Chameleon (0 points)
  - Rising Star (50 points)
  - Ocean Explorer (100 points)
  - Coral Guardian (200 points)
  - Bubble Master (350 points)
  - Chameleon Legend (500 points)
- 🎉 **Visual rewards** with confetti animations
- 🔊 **Sound effects** for achievements and interactions

### Productivity Tools
- ⏱️ **Focus Timer (Pomodoro)** - 25-minute timer with visual progress indicator
- 📊 **Statistics Dashboard** with:
  - Completion rate visualization
  - Completed vs pending task counts
  - Weekly and monthly task analytics
  - Average tasks per day
  - Best streak record
  - Total points earned

### User Experience
- 🌓 **Seamless mode switching** between minimalistic and gamified views
- 🎨 **Beautiful, responsive design** that works on all screen sizes
- 🔔 **Smart notifications** for overdue tasks
- 📱 **Progressive Web App** ready

---

## 🎨 Two Modes

### 🌞 Day Mode (Minimalistic)
Perfect for users who prefer a clean, distraction-free environment:
- Simplified interface
- Focus on task completion
- Minimal visual elements
- Calm, professional color scheme

### 🌙 Night Mode (Gamified)
Ideal for users who thrive on motivation and engagement:
- Points and scoring system
- Achievement titles and progression
- Daily streak challenges
- Visual rewards and celebrations
- Enhanced statistics and analytics

Switch between modes anytime with a single click!

---

## 🛠️ Technologies Used

- **React 19.2.1** - Modern UI library
- **React DOM 19.2.1** - DOM rendering
- **React Scripts 5.0.1** - Build tooling
- **React Icons 5.5.0** - Icon library
- **Bootstrap Icons 1.13.1** - Additional icons
- **React Confetti 6.4.0** - Celebration animations
- **React Howler 5.2.0** - Audio playback for sound effects
- **CSS3** - Styling and animations

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 14.0 or higher)
- **npm** (version 6.0 or higher) or **yarn**

You can check your versions by running:
```bash
node --version
npm --version
```

---

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Web-Engineering-OEL
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   This will install all required packages listed in `package.json`:
   - React and React DOM
   - React Scripts
   - React Icons
   - Bootstrap Icons
   - React Confetti
   - React Howler
   - Testing libraries

3. **Verify installation**
   ```bash
   npm list --depth=0
   ```

---

## 🎮 Getting Started

1. **Start the development server**
   ```bash
   npm start
   ```

2. **Open your browser**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't, manually navigate to the URL

3. **Start managing tasks!**
   - Add your first task using the input field
   - Set a deadline and category (optional)
   - Toggle between Day and Night modes using the mode switch button
   - Complete tasks to earn points and build streaks (Night Mode)

---

## 📁 Project Structure

```
Web-Engineering-OEL/
├── public/
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Categories.js          # Category filtering component
│   │   ├── DailyStreak.js         # Streak display component
│   │   ├── FocusTimer.js          # Pomodoro timer component
│   │   ├── Header.js               # App header with title
│   │   ├── ModeToggle.js          # Day/Night mode switcher
│   │   ├── OverdueAlert.js        # Overdue task notifications
│   │   ├── ScoreBoard.js          # Points and title display
│   │   ├── Statistics.js          # Analytics dashboard
│   │   ├── TaskItem.js            # Individual task component
│   │   └── TaskList.js            # Task list and input
│   ├── sounds/
│   │   ├── badge.mp3              # Achievement sound
│   │   ├── bubble.mp3             # Interaction sound
│   │   └── streak.mp3              # Streak milestone sound
│   ├── App.js                     # Main application component
│   ├── App.css                    # Application styles
│   ├── index.js                   # React entry point
│   └── index.css                  # Global styles
├── package.json                   # Dependencies and scripts
├── package-lock.json              # Locked dependency versions
└── README.md                      # This file
```

---

## 📜 Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode.
- Opens at [http://localhost:3000](http://localhost:3000)
- Page reloads automatically when you make changes
- Lint errors appear in the console

### `npm test`
Launches the test runner in interactive watch mode.
- Uses Jest and React Testing Library
- Press `a` to run all tests
- Press `q` to quit watch mode

### `npm run build`
Builds the app for production to the `build` folder.
- Optimizes the build for best performance
- Minifies files and includes hashes in filenames
- Ready for deployment

### `npm run eject`
**⚠️ Warning: This is a one-way operation!**

Removes the single build dependency and copies all configuration files into your project. You won't be able to go back, but you'll have full control over the build tools.

---

## 🔍 Features in Detail

### Task Management
- **Add Tasks**: Type in the input field and press Enter or click Add
- **Set Deadlines**: Use the datetime picker to set task deadlines
- **Categorize**: Assign tasks to categories (Work, Personal, Shopping, Health, Study, Home)
- **Filter**: Click category buttons to filter tasks
- **Complete**: Click the checkbox to mark tasks as done
- **Delete**: Remove tasks you no longer need

### Gamification System
- **Points**: Earn 10 points per completed task
- **Titles**: Progress through 6 achievement levels
- **Streaks**: Complete at least one task daily to maintain your streak
- **Best Streak**: Track your longest consecutive day record
- **Visual Feedback**: Confetti animations and sound effects celebrate achievements

### Statistics Dashboard
- **Completion Rate**: Circular progress indicator showing overall completion percentage
- **Task Counts**: View completed and pending task numbers
- **Time Periods**: Switch between weekly and monthly views
- **Averages**: See your average tasks completed per day
- **Streak Records**: Compare current streak with your best streak

### Focus Timer
- **Pomodoro Technique**: 25-minute focus sessions
- **Visual Progress**: Circular progress indicator
- **Controls**: Start, pause, and reset functionality
- **Perfect for**: Deep work sessions and time management

### Overdue Alerts
- **Automatic Detection**: System identifies tasks past their deadlines
- **Smart Notifications**: Alert banner appears when overdue tasks exist
- **Quick Navigation**: Click "View" to jump directly to overdue tasks
- **Dismissible**: Close alerts when you've addressed them

---

## 🎯 Usage Tips

1. **Start with Day Mode** if you prefer a clean interface
2. **Switch to Night Mode** when you need extra motivation
3. **Set realistic deadlines** to avoid overdue alerts
4. **Use categories** to organize different aspects of your life
5. **Build streaks** by completing at least one task daily
6. **Use the Focus Timer** for dedicated work sessions
7. **Check statistics** regularly to track your progress

---

## 🤝 Contributing

Contributions are welcome! If you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please ensure your code follows the existing style and includes appropriate tests.

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- Built with [Create React App](https://github.com/facebook/create-react-app)
- Icons provided by [React Icons](https://react-icons.github.io/react-icons/) and [Bootstrap Icons](https://icons.getbootstrap.com/)
- Sound effects and animations enhance the user experience

---

## 📧 Support

If you encounter any issues or have questions:
- Check the [Issues](https://github.com/your-repo/issues) page
- Review the code documentation
- Ensure all dependencies are correctly installed

---

**Made with ❤️ for productive people who want to stay organized and motivated!**

---

*Last updated: 2025*

