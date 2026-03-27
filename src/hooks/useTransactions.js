import { useMemo } from "react";
import { useFinance } from "../context/FinanceContext";

export function useTransactions(filters = {}) {
  const { transactions } = useFinance();
  const { search = "", category = "All", type = "All", sortBy = "date", fromDate = "", toDate = "" } = filters;

  const filtered = useMemo(() => {
    return transactions
      .filter((t) => {
        const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.notes.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "All" || t.category === category;
        const matchesType = type === "All" || t.type === type;
        const matchesFrom = !fromDate || t.date >= fromDate;
        const matchesTo = !toDate || t.date <= toDate;
        return matchesSearch && matchesCategory && matchesType && matchesFrom && matchesTo;
      })
      .sort((a, b) => {
        if (sortBy === "date") return new Date(b.date) - new Date(a.date);
        if (sortBy === "amount") return b.amount - a.amount;
        if (sortBy === "category") return a.category.localeCompare(b.category);
        return 0;
      });
  }, [transactions, search, category, type, sortBy, fromDate, toDate]);

  return filtered;
}