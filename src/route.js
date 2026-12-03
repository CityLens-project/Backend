import { Router } from "express";
import { authRouter } from "./modules/auth/auth.route.js";
import { complaintReportRouter } from "./modules/complaints/reports/complaintReport.route.js";

export const appRouter = Router();

appRouter.use("/auth", authRouter);
appRouter.use("/complaint-report", complaintReportRouter);
