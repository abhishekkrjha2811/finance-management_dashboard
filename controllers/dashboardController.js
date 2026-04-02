import Record from "../models/Record.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getSummary = asyncHandler(async (_req, res) => {
  // Aggregate once by transaction type to derive income, expenses, and net balance.
  const aggregateByType = await Record.aggregate([
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
      },
    },
  ]);

  const income = aggregateByType.find((item) => item._id === "income")?.total || 0;
  const expenses =
    aggregateByType.find((item) => item._id === "expense")?.total || 0;

  const categoryWise = await Record.aggregate([
    {
      $group: {
        _id: {
          type: "$type",
          category: "$category",
        },
        total: { $sum: "$amount" },
      },
    },
    {
      $project: {
        _id: 0,
        type: "$_id.type",
        category: "$_id.category",
        total: 1,
      },
    },
    {
      $sort: { type: 1, category: 1 },
    },
  ]);

  const recentTransactions = await Record.find()
    .sort({ date: -1, createdAt: -1 })
    .limit(5)
    .populate("createdBy", "name email role");

  res.status(200).json({
    message: "Dashboard summary fetched successfully",
    data: {
      totalIncome: income,
      totalExpenses: expenses,
      netBalance: income - expenses,
      categoryWise,
      recentTransactions,
    },
  });
});
