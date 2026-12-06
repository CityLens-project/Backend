import * as roadService from "../service/road.service.js";
import { validateBody } from "../../../lib/validation/validation.js";
import {
  createRoadDTO,
  roadIdParamsDTO,
  updateRoadDTO,
} from "../dto/road.dto.js";

export async function getAllRoads(req, res, next) {
  try {
    const roads = await roadService.getAllRoads();
    return res.json({
      message: "Roads retrieved successfully",
      success: true,
      data: roads,
    });
  } catch (err) {
    next(err);
  }
}

export async function getRoadById(req, res, next) {
  try {
    const { id } = validateBody(roadIdParamsDTO, req.params);
    const road = await roadService.getRoadById(id);
    return res.json({
      message: "Road retrieved successfully",
      success: true,
      data: road,
    });
  } catch (err) {
    next(err);
  }
}

export async function createRoad(req, res, next) {
  try {
    const roadData = validateBody(createRoadDTO, req.body);
    const road = await roadService.createRoad(roadData);
    return res.status(201).json({
      message: "Road created successfully",
      success: true,
      data: road,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateRoadById(req, res, next) {
  try {
    const { id } = validateBody(roadIdParamsDTO, req.params);
    const updateData = validateBody(updateRoadDTO, req.body);
    const road = await roadService.updateRoadById(id, updateData);
    return res.json({
      message: "Road updated successfully",
      success: true,
      data: road,
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteRoadById(req, res, next) {
  try {
    const { id } = validateBody(roadIdParamsDTO, req.params);
    const road = await roadService.deleteRoadById(id);
    return res.json({
      message: "Road deleted successfully",
      success: true,
      data: road,
    });
  } catch (err) {
    next(err);
  }
}
