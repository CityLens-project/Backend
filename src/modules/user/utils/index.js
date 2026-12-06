import { invalidUserId } from "../errors.js";

export function validateUserId(id) {
  if (!/^[a-f\d]{24}$/i.test(id)) throw invalidUserId;
}

export function canManageUser(actor, targetId) {
  return actor.role === "admin" || actor.id === targetId;
}
