# The_Calorie_Tracker
# 🍏 NutriTrack Pro (Full-Stack Calorie & Macro Tracker)

A modern, full-stack health-tracking prototype that serves as a dynamic daily food journal. NutriTrack Pro calculates nutritional intake in real-time, manages strict calorie budgets based on user goals, and provides instant visual feedback to prevent overeating.

## ✨ Features

* **Dynamic Goal Setting:** Toggle instantly between Weight Loss, Maintenance, and Muscle Gain targets without losing your daily progress.
* **Real-Time Macro Dashboard:** Visual progress bars track Calories, Protein, Carbs, and Fats against your daily limits.
* **Instant Visual Feedback:** The dashboard dynamically changes color (from success green to warning red) the moment a logged meal pushes you over your budget.
* **Simulated AI Food Scanner:** Includes a mock "Image Upload" feature that auto-fills nutritional data for rapid logging.
* **Daily History:** View all logged meals and delete items with instant recalculations.

## 🛠️ Tech Stack

**Frontend:**
* React.js (Scaffolded with Vite)
* Axios (API Communication)
* Lucide React (UI Icons)
* Custom Soft-UI CSS

**Backend:**
* Node.js & Express
* SQLite (Local Database - Zero friction setup)
* Sequelize (SQL ORM)

## 🚀 Getting Started

Because this project uses a local SQLite database, there are no external database servers to configure. You can have this running locally in less than 2 minutes.

### Prerequisites
* Node.js installed on your machine.

### Installation

**1. Clone the repository**
```bash
git clone [https://github.com/YOUR_USERNAME/calorie-tracker-pro.git](https://github.com/YOUR_USERNAME/calorie-tracker-pro.git)
cd calorie-tracker-pro
