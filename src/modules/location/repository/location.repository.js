import Location from "../model/location.model.js";

export async function findAllLocations() {
  return Location.find();
}

export async function findLocationById(id) {
  return Location.findById(id);
}

export async function createLocation(locationData) {
  return Location.create(locationData);
}

export async function updateLocationById(updatedLocation) {
  return updatedLocation.save();
}

export async function deleteLocationById(id) {
  return Location.findByIdAndDelete(id);
}
