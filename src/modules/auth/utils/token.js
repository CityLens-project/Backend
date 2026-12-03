import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { env } from "../../../lib/config/env.js";

export async function generateAccessToken(payload) {
  return jwt.sign(payload, env.jwt.secret, { expiresIn: 3600 });
}

export const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex");
};
