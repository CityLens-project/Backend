import Road from "../model/road.model.js";

export async function findAllRoads() {
  return Road.find();
}

export async function findRoadById(id) {
  return Road.findById(id);
}

export async function createRoad(roadData) {
  return Road.create(roadData);
}

export async function updateRoadById(id, updateData) {
  const road = await Road.findById(id);
  if (!road) return;

  Object.assign(road, updateData);
  return road.save();
}

export async function deleteRoadById(id) {
  return Road.findByIdAndDelete(id);
}
