import { AppError } from "../../../pkg/error/error.js";

export const complaintNotFound = new AppError(
  "Complaint report not found",
  404,
);

export const invalidComplaint = new AppError(
  "Invalid complaint report ID",
  400,
);

export const accessDenied = new AppError(
  "You are not allowed to access this complaint",
  403,
);

export const invalidFields = new AppError(
  "No valid fields provided for update",
  400,
);

export const invalidStatus = new AppError("Invalid complaint status", 400);
export const deleteSubmitNotAllowed = new AppError(
  "You can only delete submitted complaints",
  400,
);
