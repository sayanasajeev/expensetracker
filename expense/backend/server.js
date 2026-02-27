// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");

// const app = express();

// connectDB();

// app.use(cors());
// app.use(express.json());

// app.use("/api/expenses", require("./routes/expenseRoutes"));

// app.listen(5000, () => {
//   console.log("Server running on http://localhost:5000");
// });

// server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();           // Load env variables first
const connectDB = require("./config/db");

const app = express();

// Connect to MongoDB Atlas
connectDB();

// Middlewares
app.use(cors());                     // Allow cross-origin requests
app.use(express.json());             // Parse JSON bodies

// Routes
app.use("/api/expenses", require("./routes/expenseRoutes"));

// Start server on port from .env (default 3030)
const PORT = process.env.PORT || 3030;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});