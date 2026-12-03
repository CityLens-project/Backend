import { AppError } from "../../pkg/error/error.js";

export const userNotExist = new AppError("User Not Exist.", 404);
export const userAlreadyExist = new AppError("User Already Exist.", 409);
export const userAlreadyVerified = new AppError("User Already Verified.", 400);
export const userNotVerified = new AppError("User Not Verified.", 403);
export const invalidUserId = new AppError("Invalid user ID.", 400);
export const userAccessDenied = new AppError("Access denied.", 403);
