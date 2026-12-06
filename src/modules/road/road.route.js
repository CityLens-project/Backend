import { Router } from "express";
import * as roadController from "./controller/road.controller.js";
import { authGuard } from "../../lib/auth/guard.js";
import { roleGuard } from "../../lib/rbac/rbac.js";

export const roadRouter = Router();

roadRouter.get("/", authGuard, roadController.getAllRoads);
roadRouter.get("/:id", authGuard, roadController.getRoadById);
roadRouter.post(
  "/",
  authGuard,
  roleGuard("admin", "decision-maker"),
  roadController.createRoad,
);
roadRouter.patch(
  "/:id",
  authGuard,
  roleGuard("admin", "decision-maker"),
  roadController.updateRoadById,
);
roadRouter.delete(
  "/:id",
  authGuard,
  roleGuard("admin", "decision-maker"),
  roadController.deleteRoadById,
);
