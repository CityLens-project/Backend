import * as roadDamageRepository from "../repository/road-damage.repository.js";
import * as roadRepository from "../../road/repository/road.repository.js";
import * as complaintReportRepository from "../../complaints/reports/repository/complaint-report.repository.js";
import { validateId } from "../../../lib/utils/validateId.utils.js";
import { roadNotFound } from "../../road/errors.js";
import { complaintNotFound } from "../../complaints/reports/errors.js";
import {
  AIConfidenceRequired,
  invalidRoadDamageId,
  roadDamageNotFound,
} from "../errors.js";
// import { uploadFiles } from "../../../lib/utils/uploadFiles.utils.js";

async function createDamage(data) {
  const roadExists = await roadRepository.findRoadById(data.road_id);
  if (!roadExists) throw roadNotFound;

  const complaintExists = await complaintReportRepository.findComplaintById(
    data.report_id,
  );
  if (!complaintExists) throw complaintNotFound;

  // const [imageKey, videoKey] = await uploadFiles(files, "road-damage", data.road_id);

  // if (imageKey) data.imagePath = imageKey;
  // if (videoKey) data.videoPath = videoKey;

  return roadDamageRepository.create(data);
}

// Manual creation
export async function createRoadDamage(data) {
  return createDamage(data);
}

// AI creation
export async function createRoadDamageFromAI(aiResult) {
  if (aiResult.confidence === undefined) throw AIConfidenceRequired;

  return createDamage({
    road_id: aiResult.road_id,
    report_id: aiResult.report_id,
    damage_type: aiResult.damage_type,
    image_path: aiResult.image_path,
    video_path: aiResult.video_path,
    severity: aiResult.severity,
    confidence: aiResult.confidence,
    detected_at: new Date(),
  });
}

export async function getAllRoadDamages() {
  return roadDamageRepository.findAll();
}

export async function getRoadDamageById(id) {
  validateId(id, invalidRoadDamageId);

  const roadDamage = await roadDamageRepository.findById(id);
  if (!roadDamage) throw roadDamageNotFound;

  return roadDamage;
}

export async function updateRoadDamage(id, data) {
  validateId(id, invalidRoadDamageId);

  if (data.road_id) {
    const roadExists = await roadRepository.findRoadById(data.road_id);
    if (!roadExists) throw roadNotFound;
  }

  if (data.report_id) {
    const complaintExists = await complaintReportRepository.findComplaintById(
      data.report_id,
    );
    if (!complaintExists) throw complaintNotFound;
  }

  const roadDamage = await roadDamageRepository.updateById(id, data);
  if (!roadDamage) throw roadDamageNotFound;

  return roadDamage;
}

export async function deleteRoadDamage(id) {
  validateId(id, invalidRoadDamageId);

  const roadDamage = await roadDamageRepository.deleteById(id);
  if (!roadDamage) throw roadDamageNotFound;

  return roadDamage;
}
