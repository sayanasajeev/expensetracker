import { useState, useEffect } from "react";
import axios from "axios";

const ExpenseForm = ({ fetchExpenses, editData, setEditData }) => {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: "",
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editData) {
      await axios.put(
        `http://localhost:3030/api/expenses/${editData._id}`,
        form
      );
      setEditData(null);
    } else {
      await axios.post(
        "http://localhost:3030/api/expenses",
        form
      );
    }

    setForm({ title: "", amount: "", category: "Food", date: "" });
    fetchExpenses();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        required
      />

      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        required
      />

      <button type="submit">
        {editData ? "Update Expense" : "Add Expense"}
      </button>
    </form>
  );
};

export default ExpenseForm;