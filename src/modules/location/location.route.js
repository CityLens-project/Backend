import { Router } from "express";
import * as locationController from "./controller/location.controller.js";
import { authGuard } from "../../lib/auth/guard.js";
import { roleGuard } from "../../lib/rbac/rbac.js";

export const locationRouter = Router();

locationRouter.get("/", authGuard, locationController.getAllLocations);
locationRouter.get("/:id", authGuard, locationController.getLocationById);
locationRouter.post(
  "/",
  authGuard,
  roleGuard("admin", "decision-maker"),
  locationController.createLocation,
);
locationRouter.patch(
  "/:id",
  authGuard,
  roleGuard("admin", "decision-maker"),
  locationController.updateLocationById,
);
locationRouter.delete(
  "/:id",
  authGuard,
  roleGuard("admin", "decision-maker"),
  locationController.deleteLocationById,
);
