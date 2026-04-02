import mongoose from "mongoose";
import Record from "../models/Record.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createRecord = asyncHandler(async (req, res) => {
  const record = await Record.create({
    ...req.body,
    createdBy: req.user._id,
  });

  res.status(201).json({
    message: "Record created successfully",
    data: record,
  });
});

export const getRecords = asyncHandler(async (req, res) => {
  const {
    type,
    category,
    startDate,
    endDate,
    page = "1",
    limit = "10",
  } = req.query;

  // Build query only from provided filters to keep endpoint flexible.
  const query = {};

  if (type) {
    query.type = type;
  }

  if (category) {
    query.category = category;
  }

  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  const pageNumber = Number(page);
  const pageLimit = Number(limit);
  const skip = (pageNumber - 1) * pageLimit;

  const [records, totalItems] = await Promise.all([
    Record.find(query)
      .populate("createdBy", "name email role")
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(pageLimit),
    Record.countDocuments(query),
  ]);

  res.status(200).json({
    message: "Records fetched successfully",
    data: records,
    pagination: {
      page: pageNumber,
      limit: pageLimit,
      totalItems,
      totalPages: Math.ceil(totalItems / pageLimit),
    },
  });
});

export const updateRecord = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid record id");
  }

  const updatedRecord = await Record.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!updatedRecord) {
    throw new ApiError(404, "Record not found");
  }

  res.status(200).json({
    message: "Record updated successfully",
    data: updatedRecord,
  });
});

export const deleteRecord = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid record id");
  }

  const deletedRecord = await Record.findByIdAndDelete(id);

  if (!deletedRecord) {
    throw new ApiError(404, "Record not found");
  }

  res.status(200).json({
    message: "Record deleted successfully",
  });
});
