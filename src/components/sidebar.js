import { Link } from "react-router-dom";

export default function Sidebar({ role, setRole }) {
  return (
    <div className="sidebar">
      <h2>Finance</h2>

      <p>Role: {role}</p>

      <button
        onClick={() =>
          setRole(role === "admin" ? "viewer" : "admin")
        }
      >
        Switch to {role === "admin" ? "Viewer" : "Admin"}
      </button>

      <br /><br />

      <Link to="/">Dashboard</Link>
      <br />
      <Link to="/transactions">Transactions</Link>
      <br />
      <Link to="/insights">Insights</Link>
    </div>
  );
}