import { Router } from "express";
import * as roadDamageController from "./controller/road-damage.controller.js";
import { authGuard } from "../../lib/auth/guard.js";
import { roleGuard } from "../../lib/rbac/rbac.js";

export const roadDamageRouter = Router();

roadDamageRouter.get("/", authGuard, roadDamageController.getAllRoadDamages);
roadDamageRouter.get(
  "/:id",
  authGuard,
  roadDamageController.getRoadDamageById,
);
roadDamageRouter.post(
  "/",
  authGuard,
  roleGuard("admin", "decision-maker"),
  roadDamageController.createRoadDamage,
);
roadDamageRouter.patch(
  "/:id",
  authGuard,
  roleGuard("admin", "decision-maker"),
  roadDamageController.updateRoadDamage,
);
roadDamageRouter.delete(
  "/:id",
  authGuard,
  roleGuard("admin", "decision-maker"),
  roadDamageController.deleteRoadDamage,
);
