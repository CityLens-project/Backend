import { AppError } from "../../pkg/error/error.js";

export const roadNotFound = new AppError("Road not found.", 404);
export const invalidRoadId = new AppError("Invalid road ID.", 400);
