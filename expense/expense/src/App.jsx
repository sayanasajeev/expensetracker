import { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editData, setEditData] = useState(null);

  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:3030/api/expenses");
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Expense Tracker</h2>

      <ExpenseForm
        fetchExpenses={fetchExpenses}
        editData={editData}
        setEditData={setEditData}
      />

      <ExpenseList
        expenses={expenses}
        fetchExpenses={fetchExpenses}
        setEditData={setEditData}
      />
    </div>
  );
}

export default App;