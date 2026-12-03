import * as userRepository from "../repository/user.repository.js";
import { userAccessDenied, userNotExist } from "../errors.js";
import { canManageUser, validateUserId } from "../utils/index.js";

export async function getAllUsers() {
  return userRepository.findAllUsers();
}

export async function getUserById(id, actor) {
  validateUserId(id);
  if (!canManageUser(actor, id)) throw userAccessDenied;

  const user = await userRepository.findUserById(id);
  if (!user) throw userNotExist;
  return user;
}

export async function updateUserById(id, updatedData, actor) {
  validateUserId(id);
  if (!canManageUser(actor, id)) throw userAccessDenied;

  const user = await userRepository.updateUserById(id, updatedData);
  if (!user) throw userNotExist;
  return user;
}

export async function deleteUserById(id, actor) {
  validateUserId(id);
  if (!canManageUser(actor, id)) throw userAccessDenied;

  const user = await userRepository.softDeleteUserById(id);
  if (!user) throw userNotExist;
  return user;
}
