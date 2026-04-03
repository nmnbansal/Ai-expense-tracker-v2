import { Router } from "express";
import { createExpense, deleteExpense, getAllExpenses } from "../services/expenseService";
import { parseExpense, PARSE_ERROR_MESSAGE } from "../services/aiParserService";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const input = req.body?.input;

    if (typeof input !== "string" || !input.trim()) {
      return res.status(400).json({
        success: false,
        error: "Input is required and must be a non-empty string"
      });
    }

    const parsed = await parseExpense(input.trim());
    const expense = createExpense({
      ...parsed,
      originalInput: input.trim()
    });

    return res.status(201).json({
      success: true,
      expense
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";

    if (message === PARSE_ERROR_MESSAGE) {
      return res.status(400).json({
        success: false,
        error: message
      });
    }

    return res.status(500).json({
      success: false,
      error: message
    });
  }
});

router.get("/", (_req, res) => {
  try {
    const expenses = getAllExpenses();

    return res.status(200).json({
      success: true,
      expenses
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return res.status(500).json({
      success: false,
      error: message
    });
  }
});

router.delete("/:id", (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        error: "Invalid expense id"
      });
    }

    const deleted = deleteExpense(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: "Expense not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Expense deleted successfully"
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return res.status(500).json({
      success: false,
      error: message
    });
  }
});

export default router;
