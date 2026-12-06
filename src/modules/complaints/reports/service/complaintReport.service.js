import * as complaintReportRepository from "../repository/complaintReport.repository.js";
import { s3CloudProvider } from "../../../../lib/cloud/init.js";
import { validateId } from "../../../../lib/validation/validateId.js";
import { invalidLocationId } from "../../../location/errors.js";
import {
  accessDenied,
  complaintNotFound,
  deleteSubmitNotAllowed,
  invalidComplaint,
  invalidFields,
} from "../errors.js";

async function checkComplaintExists(id) {
  validateId(id, invalidComplaint);

  const complaint = await complaintReportRepository.findComplaintById(id);
  if (!complaint) throw complaintNotFound;

  return complaint;
}

function checkUserAccess(user, complaint) {
  if (user.role !== "admin" && user.id !== complaint.userId) throw accessDenied;
}

export async function createComplaintReport(data, files, userId) {
  validateId(data.locationId, invalidLocationId);

  // console.log(files.image, files.video);
  const [imageKey, videoKey] = await Promise.all([
    files?.image
      ? s3CloudProvider.uploadFile(
          files.image[0],
          `complaint-reports/${userId}`,
        )
      : null,

    files?.video
      ? s3CloudProvider.uploadFile(
          files.video[0],
          `complaint-reports/${userId}`,
        )
      : null,
  ]);

  const complaintData = {
    userId,
    locationId: data.locationId,
    description: data.description,
    imagePath: imageKey,
    videoPath: videoKey,
  };

  return await complaintReportRepository.createComplaint(complaintData);
}

export async function getAllComplaints(user) {
  const filter = user.role === "admin" ? {} : { userId: user.id };

  return complaintReportRepository.findAllComplaints(filter);
}

export async function getComplaintById(id, user) {
  const complaint = await checkComplaintExists(id);

  checkUserAccess(user, complaint);
  return complaint;
}

export async function updateComplaint(id, data, files, user) {
  const complaint = await checkComplaintExists(id);

  checkUserAccess(user, complaint);

  // Citizens can only edit newly submitted complaints.
  if (user.role !== "admin" && complaint.status !== "submitted")
    throw deleteSubmitNotAllowed;

  const [imageKey, videoKey] = await Promise.all([
    files?.image
      ? s3CloudProvider.uploadFile(
          files.image[0],
          `complaint-reports/${user.id}`,
        )
      : null,

    files?.video
      ? s3CloudProvider.uploadFile(
          files.video[0],
          `complaint-reports/${user.id}`,
        )
      : null,
  ]);

  if (imageKey) data.imagePath = imageKey;
  if (videoKey) data.videoPath = videoKey;

  if (Object.keys(data).length === 0) throw invalidFields;

  return complaintReportRepository.updateComplaint(id, data);
}

export async function updateComplaintStatus(id, status, user) {
  await checkComplaintExists(id);

  if (user.role !== "admin") throw accessDenied;

  return complaintReportRepository.updateComplaint(id, { status });
}

export async function deleteComplaint(id, user) {
  const complaint = await checkComplaintExists(id);

  checkUserAccess(user, complaint);

  return complaintReportRepository.updateComplaint(id, { isDeleted: true });
}
