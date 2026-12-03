import * as complaintReportService from "../service/complaintReport.service.js";

export async function createComplaint(req, res, next) {
  try {
    await complaintReportService.createComplaintReport(
      req.files,
      req.body,
      req.user._id,
    );
    console.log(req.files.image, req.body);
    return res.json({
      message: "Your complaint sent successfully",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}
