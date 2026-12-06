import { Types } from "mongoose";

export function validateId(id, error) {
  if (!Types.ObjectId.isValid(id)) throw error;
}
