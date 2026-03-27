# 💰 Personal Finance & Expense Analytics App

A full-featured personal finance management application built with **React**. This app helps students, freelancers, and young professionals track income and expenses, set monthly budgets, and visualize their financial behavior through interactive charts.

---

## 📌 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [React Concepts Used](#react-concepts-used)
- [External Packages](#external-packages)
- [API Integration](#api-integration)
- [Pages & Routes](#pages--routes)


---

## Overview

The **Personal Finance & Expense Analytics App** is a React-based web application that simulates a real consumer finance product. Users can record daily transactions, categorize spending, monitor budgets, and gain visual insights into their financial patterns — all within a clean, responsive UI that supports both **light and dark mode**.

---

## Problem Statement

Many students and young professionals struggle to understand where their money goes every month. Expenses are often scattered across UPI transactions, credit cards, subscriptions, and cash spending. Without a structured system, users cannot easily answer:

- How much did I spend this month?
- Which category consumes the most money?
- Am I exceeding my budget?
- Where can I cut expenses?

This app solves that by providing a single platform to record, categorize, filter, and analyze all financial activity.

---

## Features

### ✅ Feature 1 — Add Transactions
- Add income or expense transactions
- Required fields: Title, Amount, Category, Date, Type, Notes
- Expense categories: Food, Travel, Rent, Shopping, Entertainment, Health, Utilities, Subscriptions
- Income categories: Salary, Freelance, Gift, Investment, Business, Bonus, Other
- Form validation using `react-hook-form` + `yup`
- Mark transactions as **recurring** (e.g. Netflix, Rent, Gym)

### ✅ Feature 2 — Transaction List
- View all transactions in a clean list
- Each item shows: Title, Category, Amount, Date, Type
- Edit and Delete actions on every transaction
- Recurring transactions are visually highlighted with a badge

### ✅ Feature 3 — Search Transactions
- Search by title or notes
- Results update dynamically using a debounced search hook (`useDebounce`)

### ✅ Feature 4 — Filtering
- Filter by category (Food, Travel, Rent, etc.)
- Filter by transaction type (Income / Expense)
- Filter by **date range** (from date → to date)

### ✅ Feature 5 — Sorting
- Sort transactions by Date, Amount, or Category

### ✅ Feature 6 — Budget Tracking
- Set a monthly budget (e.g. ₹50,000)
- View total spending, remaining budget, and percentage used
- Color-coded progress bar (green → orange → red as budget fills up)
- Warning alert when budget exceeds 90%

### ✅ Feature 7 — Analytics Dashboard
- **Key metrics**: Total Income, Total Expenses, Net Balance, Top Spending Category
- **Pie Chart** — Spending breakdown by category
- **Bar Chart** — Income vs Expenses comparison by month
- **Line Chart** — Monthly spending trend over last 6 months

### ✅ Feature 8 — Recurring Expense Tracking
- Mark any transaction as recurring during creation
- Recurring transactions are highlighted with a 🔁 badge in the list

### ✅ Bonus Features
- 🌙 **Dark / Light Mode** toggle with localStorage persistence
- 📱 **Mobile Responsive** layout with hamburger navigation
- 💱 **Live Currency Conversion** using ExchangeRate API
- 🎞️ **Framer Motion** animations on page transitions and card entries

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | Core UI framework |
| Vite | Build tool and dev server |
| React Router DOM | Client-side routing |
| Context API | Global state management |
| react-hook-form | Form handling |
| yup | Form validation |
| recharts | Charts and data visualization |
| framer-motion | Page and card animations |
| axios | HTTP requests to external API |
| date-fns | Date formatting and parsing |
| uuid | Unique ID generation for transactions |
| react-toastify | Toast notifications |
| react-icons | Icon library |

---

## Project Structure

```
src/
├── assets/
├── components/
│   ├── BudgetCard/              # Reusable budget summary card
│   ├── Charts/
│   │   ├── SpendingPie.jsx      # Pie chart — spending by category
│   │   ├── MonthlyLine.jsx      # Line chart — monthly trend
│   │   └── IncomeExpenseBar.jsx # Bar chart — income vs expense
│   ├── CurrencyWidget/          # Live currency conversion widget
│   ├── Filters/                 # Category, type, and date range filters
│   ├── Navbar.jsx               # Responsive navbar with dark mode toggle
│   ├── SearchBar/               # Debounced search input
│   └── TransactionCard/         # Individual transaction row with actions
├── context/
│   └── FinanceContext.jsx       # Global state — transactions, budget, theme
├── hooks/
│   ├── useBudget.js             # Budget calculations for current month
│   ├── useCurrency.js           # Live exchange rate fetching and conversion
│   ├── useDebounce.js           # Debounce hook for search optimization
│   └── useTransactions.js       # Filtered and sorted transaction list
├── pages/
│   ├── Dashboard.jsx            # Summary cards, budget progress, recent transactions
│   ├── Transactions.jsx         # Full transaction list with search/filter/sort
│   ├── AddTransaction.jsx       # Add and edit transaction form
│   ├── Budget.jsx               # Budget setting and tracking
│   └── Analytics.jsx            # Charts and financial insights
├── services/
│   └── api.js                   # Axios call to ExchangeRate API
├── utils/
│   ├── constants.js             # Category lists and color mappings
│   └── currencyFormatter.js     # INR formatting utility
├── App.jsx                      # Route definitions with animated transitions
├── App.css                      # Global styles and CSS variables for theming
└── main.jsx                     # App entry point
```

---

## React Concepts Used

### `useState`
Used for managing:
- Transaction form inputs
- Search query
- Filter selections (category, type, date range)
- Sorting options
- Dark/light theme state
- Mobile menu open/close state

### `useEffect`
Used for:
- Persisting transactions and budget to localStorage
- Applying theme (`data-theme`) to document body
- Fetching live currency exchange rates on mount
- Resetting category dropdown when transaction type changes

### Context API — `FinanceContext`
Central store for the entire application. Provides:
- `transactions` — full list of all transactions
- `addTransaction()` — add a new transaction
- `deleteTransaction()` — remove by ID
- `updateTransaction()` — edit existing transaction
- `budget` — current monthly budget object
- `updateBudget()` — update the budget
- `theme` — current theme ("light" / "dark")
- `toggleTheme()` — switch between light and dark mode

### Custom Hooks

| Hook | Purpose |
|---|---|
| `useTransactions(filters)` | Returns filtered, searched, and sorted transaction list |
| `useBudget()` | Calculates current month income, expenses, net balance, % used |
| `useCurrency()` | Fetches live exchange rates and provides conversion utility |
| `useDebounce(value, delay)` | Delays search input processing for performance |

### React Router DOM
All navigation is handled client-side with `BrowserRouter` and `Routes`. Page transitions are animated using `AnimatePresence` from framer-motion.

---

## External Packages

```bash
npm install react-router-dom axios react-icons react-toastify react-hook-form @hookform/resolvers yup recharts date-fns uuid framer-motion
```

---

## API Integration

### Currency Exchange API
- **Endpoint**: `https://api.exchangerate-api.com/v4/latest/INR`
- **Used in**: `src/services/api.js` + `src/hooks/useCurrency.js`
- **Purpose**: Fetches live INR exchange rates and converts transaction amounts to USD, EUR, GBP, JPY, and AED
- **Displayed in**: Dashboard page via the `CurrencyWidget` component

---

## Pages & Routes

| Page | Route | Description |
|---|---|---|
| Dashboard | `/dashboard` | Summary cards, budget progress, recent transactions, currency widget |
| Transactions | `/transactions` | Full list with search, filter, sort, edit, delete |
| Add Transaction | `/transactions/new` | Form to add or edit a transaction |
| Budget | `/budget` | Set monthly budget, view breakdown and progress |
| Analytics | `/analytics` | Pie, bar, and line charts for financial insights |

---

