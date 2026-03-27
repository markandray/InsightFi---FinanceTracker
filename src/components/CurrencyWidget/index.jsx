import { useState } from "react";
import { useCurrency } from "../../hooks/useCurrency";
import { formatINR } from "../../utils/currencyFormatter";

const CURRENCIES = ["USD", "EUR", "GBP", "JPY", "AED"];

export default function CurrencyWidget({ totalExpenses, totalIncome }) {
  const { loading, error, formatConverted } = useCurrency();
  const [selected, setSelected] = useState("USD");

  if (error) return null;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.title}>💱 Currency Converter</h3>
        <select style={styles.select} value={selected} onChange={e => setSelected(e.target.value)}>
          {CURRENCIES.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      {loading ? (
        <p style={styles.loading}>Fetching live rates...</p>
      ) : (
        <div style={styles.grid}>
          {[
            { label: "Total Income", inr: totalIncome },
            { label: "Total Expenses", inr: totalExpenses },
          ].map(({ label, inr }) => (
            <div key={label} style={styles.row}>
              <div>
                <p style={styles.label}>{label}</p>
                <p style={styles.inr}>{formatINR(inr)}</p>
              </div>
              <div style={styles.converted}>
                <p style={styles.convertedValue}>{formatConverted(inr, selected)}</p>
                <p style={styles.convertedLabel}>live rate</p>
              </div>
            </div>
          ))}
        </div>
      )}
      <p style={styles.source}>Rates via exchangerate-api.com</p>
    </div>
  );
}

const styles = {
  card: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 20, marginBottom: 20 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  title: { fontSize: 15, fontWeight: 600, color: "var(--text-primary)" },
  select: { padding: "5px 10px", borderRadius: 8, border: "1px solid var(--border)", fontSize: 14, background: "var(--input-bg)", color: "var(--text-primary)" },
  loading: { color: "var(--text-muted)", fontSize: 13 },
  grid: { display: "flex", flexDirection: "column", gap: 10 },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--stat-bg)", borderRadius: 8, padding: "10px 14px" },
  label: { fontSize: 12, color: "var(--text-secondary)", marginBottom: 2 },
  inr: { fontSize: 15, fontWeight: 600, color: "var(--text-primary)" },
  converted: { textAlign: "right" },
  convertedValue: { fontSize: 16, fontWeight: 700, color: "#3b82f6" },
  convertedLabel: { fontSize: 11, color: "var(--text-muted)" },
  source: { fontSize: 11, color: "var(--text-muted)", marginTop: 10, textAlign: "right" },
};