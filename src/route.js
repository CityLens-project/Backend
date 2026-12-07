import { Router } from "express";
import { authRouter } from "./modules/auth/auth.route.js";
import { complaintReportRouter } from "./modules/complaints/reports/complaint-report.route.js";
import { locationRouter } from "./modules/Location/location.route.js";
import { roadRouter } from "./modules/road/road.route.js";
import { roadDamageRouter } from "./modules/road-damage/road-damage.route.js";

export const appRouter = Router();

appRouter.use("/auth", authRouter);
appRouter.use("/complaint-reports", complaintReportRouter);
appRouter.use("/locations", locationRouter);
appRouter.use("/roads", roadRouter);
appRouter.use("/road-damages", roadDamageRouter);
