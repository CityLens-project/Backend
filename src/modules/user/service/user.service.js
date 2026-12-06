import * as userRepository from "../repository/user.repository.js";
import { userAccessDenied, userNotExist } from "../errors.js";
import { invalidUserId } from "../errors.js";
import { validateId } from "../../../lib/validation/validateId.js";

export function canManageUser(actor, targetId) {
  return actor.role === "admin" || actor.id === targetId;
}

export async function getAllUsers() {
  return userRepository.findAllUsers();
}

export async function getUserById(id, actor) {
  validateId(id, invalidUserId);
  if (!canManageUser(actor, id)) throw userAccessDenied;

  const user = await userRepository.findUserById(id);
  if (!user) throw userNotExist;
  return user;
}

export async function updateUserById(id, updatedData, actor) {
  validateId(id, invalidUserId);
  if (!canManageUser(actor, id)) throw userAccessDenied;

  const user = await userRepository.updateUserById(id, updatedData);
  if (!user) throw userNotExist;
  return user;
}

export async function deleteUserById(id, actor) {
  validateId(id, invalidUserId);
  if (!canManageUser(actor, id)) throw userAccessDenied;

  const user = await userRepository.softDeleteUserById(id);
  if (!user) throw userNotExist;
  return user;
}
