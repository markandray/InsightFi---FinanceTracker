import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useFinance } from "../../context/FinanceContext";
import { formatINR } from "../../utils/currencyFormatter";
import { EXPENSE_COLORS } from "../../utils/constants";

export default function SpendingPie() {
  const { transactions } = useFinance();

  const data = Object.entries(
    transactions
      .filter(t => t.type === "expense")
      .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {})
  ).map(([name, value]) => ({ name, value }));

  if (data.length === 0) return <p style={{ color: "#94a3b8", fontSize: 14 }}>No expense data yet.</p>;

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name }) => name}>
          {data.map(entry => <Cell key={entry.name} fill={EXPENSE_COLORS[entry.name] || "#8b5cf6"} />)}
        </Pie>
        <Tooltip formatter={v => formatINR(v)} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}