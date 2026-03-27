import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FinanceProvider } from "./context/FinanceContext";
import App from "./App";
import "./App.css";

// Apply saved theme immediately on load
const savedTheme = localStorage.getItem("theme") || "light";
document.body.setAttribute("data-theme", savedTheme);

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <FinanceProvider>
      <App />
      <ToastContainer position="bottom-right" />
    </FinanceProvider>
  </BrowserRouter>
);