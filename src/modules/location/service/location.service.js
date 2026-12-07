import * as locationRepository from "../repository/location.repository.js";
import { invalidLocationId, locationNotFound } from "../errors.js";
import { validateId } from "../../../lib/utils/validateId.utils.js";

export async function getAllLocations() {
  return locationRepository.findAllLocations();
}

export async function getLocationById(id) {
  validateId(id, invalidLocationId);
  const location = await locationRepository.findLocationById(id);
  if (!location) throw locationNotFound;
  return location;
}

export async function createLocation(locationData) {
  return locationRepository.createLocation(locationData);
}

export async function updateLocationById(id, updateData) {
  validateId(id, invalidLocationId);

  const location = await locationRepository.findLocationById(id);
  if (!location) throw locationNotFound;

  Object.assign(location, updateData);
  return await locationRepository.updateLocationById(location);
}

export async function deleteLocationById(id) {
  validateId(id, invalidLocationId);
  const location = await locationRepository.deleteLocationById(id);
  if (!location) throw locationNotFound;
  return location;
}
