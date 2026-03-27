import { useState } from "react";
import { useTransactions } from "../hooks/useTransactions";
import { useDebounce } from "../hooks/useDebounce";
import { useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import TransactionCard from "../components/TransactionCard";

export default function Transactions() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const debouncedSearch = useDebounce(search);

  const filtered = useTransactions({ search: debouncedSearch, category, type, sortBy, fromDate, toDate });

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={styles.heading}>Transactions</h2>
        <button style={styles.addBtn} onClick={() => navigate("/transactions/new")}>+ Add New</button>
      </div>
      <div style={styles.filters}>
        <SearchBar value={search} onChange={setSearch} />
        <Filters
          category={category} setCategory={setCategory}
          type={type} setType={setType}
          sortBy={sortBy} setSortBy={setSortBy}
          fromDate={fromDate} setFromDate={setFromDate}
          toDate={toDate} setToDate={setToDate}
        />
      </div>
      <p style={styles.count}>{filtered.length} transaction{filtered.length !== 1 ? "s" : ""} found</p>
      {filtered.length === 0 ? (
        <div style={styles.emptyBox}>
          <p style={styles.emptyIcon}>🔍</p>
          <p style={styles.emptyText}>No transactions found.</p>
          <p style={styles.emptyHint}>Try changing your filters or add a new transaction.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <AnimatePresence>
            {filtered.map(t => <TransactionCard key={t.id} transaction={t} />)}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { maxWidth: 900, margin: "0 auto", padding: "24px 16px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  heading: { fontSize: 24, fontWeight: 700, color: "var(--text-primary)" },
  addBtn: { background: "#3b82f6", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontWeight: 600, fontSize: 14 },
  filters: { display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 },
  count: { fontSize: 13, color: "var(--text-muted)", marginBottom: 12 },
  emptyBox: { textAlign: "center", padding: "60px 20px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12 },
  emptyIcon: { fontSize: 36, marginBottom: 10 },
  emptyText: { fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginBottom: 6 },
  emptyHint: { fontSize: 13, color: "var(--text-muted)" },
};