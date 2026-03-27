import { createContext, useContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

const FinanceContext = createContext();

const thisMonth = new Date().toISOString().slice(0, 7);

const SAMPLE_DATA = [
  { id: uuidv4(), title: "Salary", amount: 50000, category: "Salary", type: "income", date: `${thisMonth}-01`, notes: "", recurring: false },
  { id: uuidv4(), title: "Rent", amount: 12000, category: "Rent", type: "expense", date: `${thisMonth}-02`, notes: "Monthly rent", recurring: true },
  { id: uuidv4(), title: "Groceries", amount: 3500, category: "Food", type: "expense", date: `${thisMonth}-05`, notes: "", recurring: false },
  { id: uuidv4(), title: "Netflix", amount: 649, category: "Subscriptions", type: "expense", date: `${thisMonth}-06`, notes: "", recurring: true },
];

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : SAMPLE_DATA;
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("budget");
    return saved ? JSON.parse(saved) : { monthlyBudget: 50000 };
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("budget", JSON.stringify(budget));
  }, [budget]);

  // This runs every time theme changes and applies it to body
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    console.log("Theme changed to:", theme); // helps debug
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === "light" ? "dark" : "light";
      return next;
    });
  };

  const addTransaction = (transaction) => {
    setTransactions((prev) => [{ ...transaction, id: uuidv4() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTransaction = (id, updated) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  };

  const updateBudget = (newBudget) => setBudget(newBudget);

  return (
    <FinanceContext.Provider value={{
      transactions, addTransaction, deleteTransaction, updateTransaction,
      budget, updateBudget, theme, toggleTheme
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  return useContext(FinanceContext);
}