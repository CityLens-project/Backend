import * as roadDamageService from "../service/road-damage.service.js";
import { validateBody } from "../../../lib/validation/validation.js";
import {
  createRoadDamageDTO,
  roadDamageIdParamsDTO,
  updateRoadDamageDTO,
} from "../dto/road-damage.dto.js";

export async function getAllRoadDamages(req, res, next) {
  try {
    const roadDamages = await roadDamageService.getAllRoadDamages();
    return res.json({
      message: "Road damages retrieved successfully",
      success: true,
      data: roadDamages,
    });
  } catch (err) {
    next(err);
  }
}

export async function getRoadDamageById(req, res, next) {
  try {
    const { id } = validateBody(roadDamageIdParamsDTO, req.params);
    const roadDamage = await roadDamageService.getRoadDamageById(id);
    return res.json({
      message: "Road damage retrieved successfully",
      success: true,
      data: roadDamage,
    });
  } catch (err) {
    next(err);
  }
}

export async function createRoadDamage(req, res, next) {
  try {
    const data = validateBody(createRoadDamageDTO, req.body);
    const roadDamage = await roadDamageService.createRoadDamage(data);
    return res.status(201).json({
      message: "Road damage created successfully",
      success: true,
      data: roadDamage,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateRoadDamage(req, res, next) {
  try {
    const { id } = validateBody(roadDamageIdParamsDTO, req.params);
    const data = validateBody(updateRoadDamageDTO, req.body);
    const roadDamage = await roadDamageService.updateRoadDamage(id, data);
    return res.json({
      message: "Road damage updated successfully",
      success: true,
      data: roadDamage,
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteRoadDamage(req, res, next) {
  try {
    const { id } = validateBody(roadDamageIdParamsDTO, req.params);
    const roadDamage = await roadDamageService.deleteRoadDamage(id);
    return res.json({
      message: "Road damage deleted successfully",
      success: true,
      data: roadDamage,
    });
  } catch (err) {
    next(err);
  }
}
