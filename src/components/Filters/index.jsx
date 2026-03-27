import { CATEGORIES } from "../../utils/constants";

export default function Filters({ category, setCategory, type, setType, sortBy, setSortBy, fromDate, setFromDate, toDate, setToDate }) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.row}>
        <select style={styles.select} value={category} onChange={e => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select style={styles.select} value={type} onChange={e => setType(e.target.value)}>
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select style={styles.select} value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="date">Sort: Date</option>
          <option value="amount">Sort: Amount</option>
          <option value="category">Sort: Category</option>
        </select>
      </div>
      <div style={styles.row}>
        <div style={styles.dateGroup}>
          <label style={styles.dateLabel}>From</label>
          <input style={styles.dateInput} type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
        </div>
        <div style={styles.dateGroup}>
          <label style={styles.dateLabel}>To</label>
          <input style={styles.dateInput} type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
        </div>
        {(fromDate || toDate) && (
          <button style={styles.clearBtn} onClick={() => { setFromDate(""); setToDate(""); }}>✕ Clear dates</button>
        )}
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: "flex", flexDirection: "column", gap: 10 },
  row: { display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" },
  select: { flex: 1, minWidth: 130, padding: "8px 12px", borderRadius: 8, border: "1px solid var(--border)", fontSize: 14, background: "var(--input-bg)", color: "var(--text-primary)" },
  dateGroup: { display: "flex", alignItems: "center", gap: 6 },
  dateLabel: { fontSize: 13, color: "var(--text-secondary)", whiteSpace: "nowrap" },
  dateInput: { padding: "8px 10px", borderRadius: 8, border: "1px solid var(--border)", fontSize: 14, background: "var(--input-bg)", color: "var(--text-primary)" },
  clearBtn: { background: "none", border: "1px solid var(--border)", borderRadius: 8, padding: "7px 12px", fontSize: 13, color: "#f43f5e", cursor: "pointer" },
};