import ApiError from "../utils/ApiError.js";

export const notFound = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

export const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;

  if (error.name === "ValidationError") {
    const details = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({
      message: "Validation error",
      details,
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      message: "Duplicate value error",
      details: ["A record with this unique field already exists"],
    });
  }

  return res.status(statusCode).json({
    message: error.message || "Internal server error",
  });
};
