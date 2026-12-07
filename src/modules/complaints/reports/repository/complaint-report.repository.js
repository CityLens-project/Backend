import { ComplaintReport } from "../model/complaint-report.model.js";

export async function createComplaint(complaintData) {
  return ComplaintReport.create(complaintData);
}

export async function findAllComplaints(filter = {}) {
  return ComplaintReport.find(filter)
    .populate("userId", "name email")
    .populate("locationId");
}

export async function findComplaintById(id) {
  return ComplaintReport.findById(id)
    .populate("userId", "name email")
    .populate("locationId");
}

export async function updateComplaint(id, data) {
  return ComplaintReport.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true,
  })
    .populate("userId", "name email")
    .populate("locationId");
}

export async function deleteComplaint(id) {
  return ComplaintReport.findByIdAndDelete(id);
}
