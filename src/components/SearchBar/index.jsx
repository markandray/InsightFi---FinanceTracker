import { MdSearch, MdClose } from "react-icons/md";

export default function SearchBar({ value, onChange }) {
  return (
    <div style={styles.wrapper}>
      <MdSearch style={styles.icon} />
      <input
        style={styles.input}
        placeholder="Search by title or notes..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      {value && (
        <MdClose style={{ ...styles.icon, cursor: "pointer", right: 10, left: "auto" }} onClick={() => onChange("")} />
      )}
    </div>
  );
}

const styles = {
  wrapper: { position: "relative", display: "flex", alignItems: "center", flex: 2, minWidth: 200 },
  icon: { position: "absolute", left: 10, color: "var(--text-muted)", fontSize: 18 },
  input: { width: "100%", padding: "8px 12px 8px 34px", borderRadius: 8, border: "1px solid var(--border)", fontSize: 14, boxSizing: "border-box", background: "var(--input-bg)", color: "var(--text-primary)" },
};