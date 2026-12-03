import * as userService from "../service/user.service.js";
import { validateBody } from "../../../lib/validation/validation.js";
import { updateUserDTO, userIdParamsDTO } from "../dto/user.dto.js";

export async function getAllUsers(req, res, next) {
  try {
    const users = await userService.getAllUsers();
    return res.json({
      message: "Users retrieved successfully",
      success: true,
      data: users,
    });
  } catch (err) {
    next(err);
  }
}

export async function getUserById(req, res, next) {
  try {
    const { id } = validateBody(userIdParamsDTO, req.params);
    const user = await userService.getUserById(id, req.user);
    return res.json({
      message: "User retrieved successfully",
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateUserById(req, res, next) {
  try {
    const { id } = validateBody(userIdParamsDTO, req.params);
    const updatedData = validateBody(updateUserDTO, req.body);
    const user = await userService.updateUserById(id, updatedData, req.user);
    return res.json({
      message: "User updated successfully",
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteUserById(req, res, next) {
  try {
    const { id } = validateBody(userIdParamsDTO, req.params);
    await userService.deleteUserById(id, req.user);
    return res.json({
      message: "User deleted successfully",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}
