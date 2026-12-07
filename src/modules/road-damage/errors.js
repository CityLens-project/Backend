import { AppError } from "../../pkg/error/error.js";

export const AIConfidenceRequired = new AppError(
  "AI confidence is required",
  400,
);
export const roadDamageNotFound = new AppError("Road damage not found", 404);
export const invalidRoadDamageId = new AppError("Invalid road damage ID", 400);
