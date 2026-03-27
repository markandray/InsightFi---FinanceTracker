import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useFinance } from "../../context/FinanceContext";
import { formatINR } from "../../utils/currencyFormatter";
import { format, parseISO } from "date-fns";

export default function MonthlyLine() {
  const { transactions } = useFinance();

  const data = Object.entries(
    transactions.reduce((acc, t) => {
      const m = format(parseISO(t.date), "MMM yy");
      if (!acc[m]) acc[m] = { month: m, income: 0, expense: 0 };
      acc[m][t.type === "income" ? "income" : "expense"] += t.amount;
      return acc;
    }, {})
  ).map(([, v]) => v).slice(-6);

  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={v => `₹${v / 1000}k`} />
        <Tooltip formatter={v => formatINR(v)} />
        <Legend />
        <Line type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}