import bcrypt from "bcrypt";
import crypto from "crypto";

export async function hash(password) {
  return await bcrypt.hash(password, 10);
}

export async function compareHash(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}

export const hashRefreshToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};
