import { AppError } from "../../pkg/error/error.js";

export const otpExpired = new AppError("OTP is expired.", 404);
export const invalidCode = new AppError("Invalid OTP.", 400);
export const invalidEmailOrPassword = new AppError(
  "Invalid email or password.",
  403,
);
export const requiredRefreshToken = new AppError(
  "Refresh token is required",
  400,
);
export const expiredRefreshToken = new AppError(
  "Invalid or expired refresh token",
  404,
);
export const usedRefreshToken = new AppError("Refresh token already used", 404);
