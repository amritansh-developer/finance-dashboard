import { useState } from "react";

export default function Transactions({ role, transactions, setTransactions }) {

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [sort, setSort] = useState("none");
    const [showModal, setShowModal] = useState(false);

    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("income");
    const [date, setDate] = useState("");

    // filter
    let filteredData = transactions
        .filter((item) =>
            item.category.toLowerCase().includes(search.toLowerCase())
        )
        .filter((item) => {
            if (filter === "all") return true;
            return item.type === filter;
        });

    // sort
    if (sort === "high") {
        filteredData = [...filteredData].sort((a, b) => b.amount - a.amount);
    } else if (sort === "low") {
        filteredData = [...filteredData].sort((a, b) => a.amount - b.amount);
    }

    const handleAdd = () => {
        if (!category || !amount || !date) return;

        const newTransaction = {
            id: Date.now(),
            category,
            amount: Number(amount),
            type,
            date
        };

        setTransactions([...transactions, newTransaction]);

        setCategory("");
        setAmount("");
        setType("income");
        setShowModal(false);
    };
    const handleDelete = (id) => {
        const updated = transactions.filter((item) => item.id !== id);
        setTransactions(updated);
    };
    return (
        <div>
            <h1>Transactions</h1>

            {/* filter button */}
            <div>
                <button onClick={() => setFilter("all")}>All</button>
                <button onClick={() => setFilter("income")}>Income</button>
                <button onClick={() => setFilter("expense")}>Expense</button>
            </div>

            {/* sort button */}
            <div>
                <button onClick={() => setSort("high")}>High → Low</button>
                <button onClick={() => setSort("low")}>Low → High</button>
            </div>

            {/* admin */}
            {role === "admin" && (
                <button onClick={() => setShowModal(true)}>
                    + Add Transaction
                </button>
            )}

            {/* search */}
            <input
                type="text"
                placeholder="Search category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredData.map((item) => (
                <div key={item.id} className="transaction">
                    <span>
                        {item.category} - ₹{item.amount} ({item.type}) - {item.date}
                    </span>

                    {role === "admin" && (
                        <button onClick={() => handleDelete(item.id)}>
                            Delete
                        </button>
                    )}
                </div>
            ))}

            {showModal && (
                <div className="modal">
                    <div className="modal-content">
                        <h2>Add Transaction</h2>

                        <input
                            type="text"
                            placeholder="Category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Amount"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        >
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>

                        <br /><br />

                        <button onClick={handleAdd}>Add</button>
                        <button onClick={() => setShowModal(false)}>Cancel</button>
                    </div>
                </div>
            )}
        </div>
    );
}