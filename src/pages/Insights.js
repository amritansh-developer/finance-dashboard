import { 
  PieChart, Pie, Cell, Tooltip, Legend,
  LineChart, Line, XAxis, YAxis, CartesianGrid 
} from "recharts";

export default function Insights({ transactions }) {

  const totalTransactions = transactions.length;

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => acc + item.amount, 0);

  const highestExpense = transactions
    .filter((item) => item.type === "expense")
    .sort((a, b) => b.amount - a.amount)[0];

  // pie data
  const categoryData = transactions
    .filter(item => item.type === "expense")
    .reduce((acc, curr) => {
      const existing = acc.find(i => i.name === curr.category);

      if (existing) {
        existing.value += curr.amount;
      } else {
        acc.push({ name: curr.category, value: curr.amount });
      }

      return acc;
    }, []);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#FF6384"];

  // line data
  const lineData = transactions
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(item => ({
      date: new Date(item.date).toLocaleDateString(),
      amount: item.amount
    }));

  return (
    <div>
      <h1>Insights</h1>

      {/* top cards */}
      <div className="card-container">
        <div className="card">Total Transactions: {totalTransactions}</div>
        <div className="card">Total Income: ₹{totalIncome}</div>
        <div className="card">Total Expense: ₹{totalExpense}</div>
      </div>

      <br />

      {/* highest expense */}
      <div className="card">
        <h3>Highest Expense</h3>
        {highestExpense ? (
          <p>{highestExpense.category} - ₹{highestExpense.amount}</p>
        ) : (
          <p>No expense data</p>
        )}
      </div>

      <br />

      {/* pie chart */}
      <div className="card">
        <h3>Spending Breakdown</h3>

        {categoryData.length > 0 ? (
          <PieChart width={400} height={300}>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        ) : (
          <p>No expense data</p>
        )}
      </div>

      <br />

      {/* line chart */}
      <div className="card">
        <h3>Transaction Trend</h3>

        {lineData.length > 0 ? (
          <LineChart width={500} height={300} data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="amount" />
          </LineChart>
        ) : (
          <p>No data available</p>
        )}
      </div>

    </div>
  );
}