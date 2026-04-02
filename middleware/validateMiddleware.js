import ApiError from "../utils/ApiError.js";

export const validateRecordPayload = (req, _res, next) => {
  const { amount, type, category, date } = req.body;

  if (amount === undefined || Number(amount) <= 0) {
    throw new ApiError(400, "Amount must be greater than 0");
  }

  if (!["income", "expense"].includes(type)) {
    throw new ApiError(400, "Type must be either 'income' or 'expense'");
  }

  if (!category || typeof category !== "string") {
    throw new ApiError(400, "Category is required and must be a string");
  }

  if (!date || Number.isNaN(Date.parse(date))) {
    throw new ApiError(400, "Date is required and must be a valid date");
  }

  next();
};

export const validatePagination = (req, _res, next) => {
  const { page = "1", limit = "10" } = req.query;

  if (Number(page) < 1 || Number(limit) < 1 || Number(limit) > 100) {
    throw new ApiError(400, "Invalid pagination values. Use page>=1 and 1<=limit<=100");
  }

  next();
};
