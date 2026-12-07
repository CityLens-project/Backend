import { Router } from "express";
import * as complaintReportController from "./controller/complaint-report.controller.js";
import { multerUploadFields } from "../../../lib/media/multer.js";
import { authGuard } from "../../../lib/auth/guard.js";

export const complaintReportRouter = Router();

complaintReportRouter.use(authGuard);
complaintReportRouter.post(
  "/",
  multerUploadFields([
    { name: "video", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  complaintReportController.createComplaint,
);
complaintReportRouter.get("/", complaintReportController.getAllComplaints);
complaintReportRouter.get("/:id", complaintReportController.getComplaintById);
complaintReportRouter.patch(
  "/:id",
  multerUploadFields([
    { name: "video", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  complaintReportController.updateComplaint,
);

complaintReportRouter.patch(
  "/:id/status",
  complaintReportController.updateComplaintStatus,
);
complaintReportRouter.delete("/:id", complaintReportController.deleteComplaint);
