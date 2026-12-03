import * as complaintReportRepository from "../repository/complaintReport.repository.js";
import { s3CloudProvider } from "../../../../lib/cloud/init.js";

export async function createComplaintReport(data, files, userId) {
  const imageKey = s3CloudProvider.uploadFile(
    files.image,
    `complaint-report/${userId}`,
  );
  const videoKey = s3CloudProvider.uploadFile(
    files.video,
    `complaint-report/${userId}`,
  );
  const complaintData = {
    user: userId,
    // locationId: data.locationId,
    description: data.description,
    imagePath: imageKey ?? null,
    videoPath: videoKey ?? null,
  };

  return await complaintReportRepository.createReport(complaintData);
}
