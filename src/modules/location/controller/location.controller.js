import * as locationService from "../service/location.service.js";
import { validateBody } from "../../../lib/validation/validation.js";
import {
  createLocationDTO,
  locationIdParamsDTO,
  updateLocationDTO,
} from "../dto/location.dto.js";

export async function getAllLocations(req, res, next) {
  try {
    const locations = await locationService.getAllLocations();
    return res.json({
      message: "Locations retrieved successfully",
      success: true,
      data: locations,
    });
  } catch (err) {
    next(err);
  }
}

export async function getLocationById(req, res, next) {
  try {
    const { id } = validateBody(locationIdParamsDTO, req.params);
    const location = await locationService.getLocationById(id);
    return res.json({
      message: "Location retrieved successfully",
      success: true,
      data: location,
    });
  } catch (err) {
    next(err);
  }
}

export async function createLocation(req, res, next) {
  try {
    const locationData = validateBody(createLocationDTO, req.body);
    const location = await locationService.createLocation(locationData);
    return res.status(201).json({
      message: "Location created successfully",
      success: true,
      data: location,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateLocationById(req, res, next) {
  try {
    const { id } = validateBody(locationIdParamsDTO, req.params);
    const updateData = validateBody(updateLocationDTO, req.body);
    const location = await locationService.updateLocationById(id, updateData);
    return res.json({
      message: "Location updated successfully",
      success: true,
      data: location,
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteLocationById(req, res, next) {
  try {
    const { id } = validateBody(locationIdParamsDTO, req.params);
    const location = await locationService.deleteLocationById(id);
    return res.json({
      message: "Location deleted successfully",
      success: true,
      data: location,
    });
  } catch (err) {
    next(err);
  }
}
