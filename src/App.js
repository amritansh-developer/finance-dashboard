import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/sidebar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/transactions";
import Insights from "./pages/Insights";
import "./styles/main.css";

function App() {
  const [role, setRole] = useState("viewer");

  const [transactions, setTransactions] = useState([
  { id: 1, category: "Food", amount: 500, type: "expense", date: "2026-04-01" },
  { id: 2, category: "Salary", amount: 5000, type: "income", date: "2026-04-01" },
  { id: 3, category: "Shopping", amount: 1200, type: "expense", date: "2026-04-02" },
]);

  
  return (
    <BrowserRouter>
      <div className="container">
        <Sidebar role={role} setRole={setRole} />

        <div className="main">
          <Routes>
            <Route
              path="/"
              element={<Dashboard transactions={transactions} />}
            />

            <Route
              path="/transactions"
              element={
                <Transactions
                  role={role}
                  transactions={transactions}
                  setTransactions={setTransactions}
                />
              }
            />

<Route
  path="/insights"
  element={<Insights transactions={transactions} />}
/>          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;