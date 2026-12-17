import { useEffect, useState } from "react";
import axios from "axios";
import AuthForm from "./components/AuthForm";
import CategoryForm from "./components/CategoryForm";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryPanel from "./components/SummaryPanel";
import "./App.css";

const API_HOST = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");
const API_BASE = `${API_HOST}/api`;

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [userName, setUserName] = useState(() => localStorage.getItem("userName") || "");
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");

  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    delete axios.defaults.headers.common["Authorization"];
    setToken(null);
    setUserName("");
    setCategories([]);
    setExpenses([]);
    setSummary([]);
    setSelectedCategoryId("");
  };

  const fetchCategories = async () => {
    const res = await axios.get(`${API_BASE}/categories`);
    setCategories(res.data);
  };

  const fetchExpenses = async (categoryId = selectedCategoryId) => {
    const url = categoryId
      ? `${API_BASE}/expenses?categoryId=${categoryId}`
      : `${API_BASE}/expenses`;
    const res = await axios.get(url);
    setExpenses(res.data);
  };

  const fetchSummary = async () => {
    const res = await axios.get(`${API_BASE}/expenses/summary`);
    setSummary(res.data);
  };

  const refreshAll = async () => {
    if (!token) return;
    try {
      await Promise.all([fetchCategories(), fetchExpenses(), fetchSummary()]);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        handleLogout();
      } else {
        console.error("Failed to fetch data:", err);
      }
    }
  };

  useEffect(() => {
    refreshAll();
  }, [token]);

  const handleAuthSuccess = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("userName", data.name);
    axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
    setUserName(data.name);
    setToken(data.token);
  };

  const handleFilterChange = (categoryId) => {
    setSelectedCategoryId(categoryId);
    fetchExpenses(categoryId);
  };

  if (!token) {
    return <AuthForm onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="container">
      <div className="app-header">
        <h1>Personal Expense Tracker</h1>
        <div className="user-bar">
          <span>Hi, {userName}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <SummaryPanel
        summary={summary}
        selectedCategoryId={selectedCategoryId}
        onCategoryClick={handleFilterChange}
      />

      <div className="forms-grid">
        <CategoryForm onCategoryAdded={refreshAll} />
        <ExpenseForm categories={categories} onExpenseAdded={refreshAll} />
      </div>

      <ExpenseList
        expenses={expenses}
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onFilterChange={handleFilterChange}
        onExpenseDeleted={refreshAll}
        onExpenseUpdated={refreshAll}
      />
    </div>
  );
}

export default App;
