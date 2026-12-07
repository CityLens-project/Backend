import z from "zod";

const roadDamageFields = {
  road_id: z.string().regex(/^[a-f\d]{24}$/i),
  report_id: z.string().regex(/^[a-f\d]{24}$/i),
  damage_type: z.enum(["pothole", "crack", "rutting", "other"]),
  image_path: z.string().trim().nullable(),
  video_path: z.string().trim().nullable(),
  severity: z.enum(["low", "medium", "high", "critical"]),
  confidence: z.number().min(0).max(1).nullable(),
  status: z.enum(["pending", "verified", "resolved", "rejected"]),
  detected_at: z.coerce.date(),
};

export const roadDamageIdParamsDTO = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, "Must be a valid road damage ID"),
});

export const createRoadDamageDTO = z
  .object({
    road_id: roadDamageFields.road_id,
    report_id: roadDamageFields.report_id,
    damage_type: roadDamageFields.damage_type,
    image_path: roadDamageFields.image_path.optional(),
    video_path: roadDamageFields.video_path.optional(),
    severity: roadDamageFields.severity,
    confidence: roadDamageFields.confidence.optional(),
    status: roadDamageFields.status.optional(),
    detected_at: roadDamageFields.detected_at.optional(),
  })
  .strict();

export const updateRoadDamageDTO = z
  .object({
    road_id: roadDamageFields.road_id.optional(),
    report_id: roadDamageFields.report_id.optional(),
    damage_type: roadDamageFields.damage_type.optional(),
    image_path: roadDamageFields.image_path.optional(),
    video_path: roadDamageFields.video_path.optional(),
    severity: roadDamageFields.severity.optional(),
    confidence: roadDamageFields.confidence.optional(),
    status: roadDamageFields.status.optional(),
    detected_at: roadDamageFields.detected_at.optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    path: ["body"],
    message: "Provide at least one field to update",
  });
