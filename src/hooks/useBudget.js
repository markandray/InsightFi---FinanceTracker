import { useMemo } from "react";
import { useFinance } from "../context/FinanceContext";
import { format } from "date-fns";

export function useBudget() {
  const { transactions, budget } = useFinance();

  const currentMonth = format(new Date(), "yyyy-MM");

  const { totalIncome, totalExpenses, netBalance, percentUsed } = useMemo(() => {
    const monthly = transactions.filter((t) => t.date.startsWith(currentMonth));
    const totalIncome = monthly.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const totalExpenses = monthly.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return {
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
      percentUsed: budget.monthlyBudget ? Math.round((totalExpenses / budget.monthlyBudget) * 100) : 0,
    };
  }, [transactions, budget, currentMonth]);

  return { totalIncome, totalExpenses, netBalance, percentUsed, monthlyBudget: budget.monthlyBudget };
}