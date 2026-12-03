import { ComplaintReport } from "../model/complaintReport.model.js";

export async function createReport(reportData) {
  return await ComplaintReport.create(reportData);
}
