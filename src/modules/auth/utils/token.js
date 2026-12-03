import jwt from "jsonwebtoken";
import crypto from "node:crypto";

export async function generateAccessToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: 3600 });
}

export const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};
