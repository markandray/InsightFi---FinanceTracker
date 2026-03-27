import { useState, useEffect } from "react";
import { fetchExchangeRates } from "../services/api";

export function useCurrency() {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExchangeRates()
      .then(setRates)
      .catch(() => setError("Failed to fetch rates"))
      .finally(() => setLoading(false));
  }, []);

  function convert(amountInINR, toCurrency) {
    if (!rates || !rates[toCurrency]) return null;
    return (amountInINR * rates[toCurrency]).toFixed(2);
  }

  function formatConverted(amountInINR, toCurrency) {
    const val = convert(amountInINR, toCurrency);
    if (!val) return "—";
    const symbols = { USD: "$", EUR: "€", GBP: "£", JPY: "¥", AED: "د.إ" };
    return `${symbols[toCurrency] || toCurrency} ${val}`;
  }

  return { rates, loading, error, convert, formatConverted };
}