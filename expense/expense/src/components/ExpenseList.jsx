import axios from "axios";

const ExpenseList = ({ expenses, fetchExpenses, setEditData }) => {

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3030/api/expenses/${id}`);
    fetchExpenses();
  };

  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>Title</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((exp) => (
          <tr key={exp._id}>
            <td>{exp.title}</td>
            <td>{exp.amount}</td>
            <td>{exp.category}</td>
            <td>{new Date(exp.date).toLocaleDateString()}</td>
            <td>
              <button onClick={() => setEditData(exp)}>Edit</button>
              <button onClick={() => handleDelete(exp._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExpenseList;