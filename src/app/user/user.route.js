import { Router } from "express";
import * as userController from "./controller/user.controller.js";
import { authGuard } from "../../lib/auth/guard.js";
import { roleGuard } from "../../lib/rbac/rbac.js";

export const userRouter = Router();

userRouter.get("/", authGuard, roleGuard("admin"), userController.getAllUsers);
userRouter.get("/:id", authGuard, userController.getUserById);
userRouter.patch("/:id", authGuard, userController.updateUserById);
userRouter.delete("/:id", authGuard, userController.deleteUserById);
