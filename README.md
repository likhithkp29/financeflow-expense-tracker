# FinanceFlow — Personal Finance & Expense Tracker

A 4-page Personal Finance & Expense Tracker web application built with HTML, CSS, JavaScript, and Chart.js. It supports full transaction management, interactive spending analytics, monthly budget alerts, persistent dark mode, browser `localStorage` sync, and CSV report export.

**Live Demo:** [https://likhithkp29.github.io/financeflow-expense-tracker/](https://likhithkp29.github.io/financeflow-expense-tracker/)

> **Quick Demo Tip:** Click **Load Sample Data** in the top-right navigation bar on any page to instantly populate demo transactions, charts, and a ₹9,000 monthly budget.

## Team Roles & Module Split

| Team Member | Role | Branch | Files | Responsibilities |
| :--- | :--- | :--- | :--- | :--- |
| **Likhith Gowda K P** ([@likhithkp29](https://github.com/likhithkp29)) | Team Lead | `main`, `feature/dashboard` | `index.html`, `js/dashboard.js`, `css/style.css`, `README.md` | Repository architecture, PR reviews & merges, GitHub Pages deployment, dashboard overview, responsive UI & dark mode styling |
| **Adhoksh N Amarnath** ([@Adhoksh2007](https://github.com/Adhoksh2007)) | Developer | `feature/transactions` | `transactions.html`, `js/transactions.js` | Add/Edit/Delete transactions, form validation, live search & category/type filters |
| **Rajas B Chavan** ([@mitrooon](https://github.com/mitrooon)) | Developer | `feature/analytics` | `analytics.html`, `js/charts.js` | Monthly budget limit tracker, category doughnut chart, income vs. expense bar chart |
| **Amogh K Desai** ([@amoghskdesai](https://github.com/amoghskdesai)) | Developer | `feature/storage-export` | `data.html`, `js/storage.js` | `localStorage` data engine, persistent dark mode sync, global sample data loader & CSV export |

## Key Features

- **Dashboard (`index.html`):** Real-time total balance, income, expenses, savings rate, monthly budget snapshot, and recent activity feed.
- **Transactions (`transactions.html`):** Add, edit, and delete entries with form validation, live title search, and type/category filters.
- **Analytics & Budget (`analytics.html`):** Configurable monthly spending limit with color-coded alerts, category doughnut chart, and income vs. expense bar chart powered by Chart.js.
- **Data & Export (`data.html`):** Client-side `localStorage` persistence, cross-page dark mode toggle, one-click sample data simulation, and Excel-ready `expenses.csv` export.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6)
- **Charts:** Chart.js (CDN)
- **Storage:** Browser `localStorage`
- **Version Control & Hosting:** Git, GitHub (Feature Branch + Pull Request workflow), GitHub Pages

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/likhithkp29/financeflow-expense-tracker.git
   ```
2. Open the folder in **VS Code**.
3. Right-click `index.html` and select **Open with Live Server**.
4. Click **Load Sample Data** in the top-right navbar on any page to test all modules immediately.