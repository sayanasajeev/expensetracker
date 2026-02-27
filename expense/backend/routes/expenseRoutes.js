


// // routes/expenseRoutes.js
// const express = require("express");
// const router = express.Router();
// const Expense = require("../models/Expense");

// // CREATE - Add Expense
// router.post("/", async (req, res) => {
//   try {
//     const newExpense = new Expense(req.body);
//     const savedExpense = await newExpense.save();
//     res.status(201).json(savedExpense);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // READ - Get All Expenses
// router.get("/", async (req, res) => {
//   try {
//     const expenses = await Expense.find().sort({ createdAt: -1 });
//     res.json(expenses);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // UPDATE - Update Expense by ID
// router.put("/:id", async (req, res) => {
//   try {
//     const updatedExpense = await Expense.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true }
//     );
//     if (!updatedExpense) {
//       return res.status(404).json({ message: "Expense not found" });
//     }
//     res.json(updatedExpense);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // DELETE - Delete Expense by ID
// router.delete("/:id", async (req, res) => {
//   try {
//     const deletedExpense = await Expense.findByIdAndDelete(req.params.id);
//     if (!deletedExpense) {
//       return res.status(404).json({ message: "Expense not found" });
//     }
//     res.json({ message: "Expense deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// module.exports = router;



// routes/expenseRoutes.js
const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// CREATE - Add Expense
router.post("/", async (req, res) => {
  try {
    const newExpense = new Expense(req.body);
    const savedExpense = await newExpense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ - Get All Expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE - Update Expense by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: 'after' }  // <-- changed from { new: true }
    );

    if (!updatedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE - Delete Expense by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(req.params.id);
    if (!deletedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;