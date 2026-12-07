import { validateBody } from "../../../../lib/validation/validation.js";
import {
  createComplaintDTO,
  updateComplaintDTO,
  updateComplaintStatusDTO,
} from "../dto/complaint-report.dto.js";
import * as complaintReportService from "../service/complaint-report.service.js";

export async function createComplaint(req, res, next) {
  try {
    const data = validateBody(createComplaintDTO, req.body);
    // console.log(req.user.id);
    const complaintData = await complaintReportService.createComplaintReport(
      data,
      req.files,
      req.user.id,
    );

    // console.log(req.files.image, req.body, data);
    return res.json({
      message: "Your complaint sent successfully",
      success: true,
      data: complaintData,
    });
  } catch (err) {
    next(err);
  }
}

export async function getAllComplaints(req, res, next) {
  try {
    const complaints = await complaintReportService.getAllComplaints(req.user);

    return res.json({
      message: "Complaints retrieved successfully",
      success: true,
      results: complaints.length,
      data: complaints,
    });
  } catch (err) {
    next(err);
  }
}

export async function getComplaintById(req, res, next) {
  try {
    const complaint = await complaintReportService.getComplaintById(
      req.params.id,
      req.user,
    );

    return res.json({
      message: "Complaints retrieved successfully",
      success: true,
      data: complaint,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateComplaint(req, res, next) {
  try {
    const data = validateBody(updateComplaintDTO, req.body);

    const complaint = await complaintReportService.updateComplaint(
      req.params.id,
      data,
      req.files,
      req.user,
    );

    return res.json({
      message: "Complaint updated successfully",
      success: true,
      data: complaint,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateComplaintStatus(req, res, next) {
  try {
    const data = validateBody(updateComplaintStatusDTO, req.body);

    const complaint = await complaintReportService.updateComplaintStatus(
      req.params.id,
      data.status,
      req.user,
    );

    return res.json({
      message: "Complaint status updated successfully",
      success: true,
      data: complaint,
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteComplaint(req, res, next) {
  try {
    await complaintReportService.deleteComplaint(req.params.id, req.user);

    return res.json({
      message: "Complaint deleted successfully",
      success: true,
    });
  } catch (err) {
    next(err);
  }
}
