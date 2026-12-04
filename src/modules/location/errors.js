import { AppError } from "../../pkg/error/error.js";

export const locationNotFound = new AppError("Location not found.", 404);
export const invalidLocationId = new AppError("Invalid location ID.", 400);
