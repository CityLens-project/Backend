import * as roadRepository from "../repository/road.repository.js";
import { invalidRoadId, roadNotFound } from "../errors.js";
import { validateId } from "../../../lib/utils/validateId.utils.js";

export async function getAllRoads() {
  return roadRepository.findAllRoads();
}

export async function getRoadById(id) {
  validateId(id, invalidRoadId);
  const road = await roadRepository.findRoadById(id);
  if (!road) throw roadNotFound;
  return road;
}

export async function createRoad(roadData) {
  return roadRepository.createRoad(roadData);
}

export async function updateRoadById(id, updateData) {
  validateId(id, invalidRoadId);
  const road = await roadRepository.updateRoadById(id, updateData);
  if (!road) throw roadNotFound;
  return road;
}

export async function deleteRoadById(id) {
  validateId(id, invalidRoadId);
  const road = await roadRepository.deleteRoadById(id);
  if (!road) throw roadNotFound;
  return road;
}
