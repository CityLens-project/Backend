import z from "zod";

const coordinateDTO = z.tuple([
  z.number().min(-180).max(180),
  z.number().min(-90).max(90),
]);

const geometryDTO = z
  .object({
    type: z.literal("LineString").default("LineString"),
    coordinates: z.array(coordinateDTO).min(2),
  })
  .strict();

const roadFields = {
  road_name: z.string().trim().min(1),
  speed_limit: z.number().min(1),
  status: z.enum(["open", "closed", "under_maintenance"]),
  start_location_id: z.string().regex(/^[a-f\d]{24}$/i),
  end_location_id: z.string().regex(/^[a-f\d]{24}$/i),
  geom: geometryDTO,
};

export const roadIdParamsDTO = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, "Must be a valid road ID"),
});

export const createRoadDTO = z
  .object({
    road_name: roadFields.road_name,
    speed_limit: roadFields.speed_limit,
    status: roadFields.status.optional(),
    start_location_id: roadFields.start_location_id,
    end_location_id: roadFields.end_location_id,
    geom: roadFields.geom,
  })
  .strict();

export const updateRoadDTO = z
  .object({
    road_name: roadFields.road_name.optional(),
    speed_limit: roadFields.speed_limit.optional(),
    status: roadFields.status.optional(),
    start_location_id: roadFields.start_location_id.optional(),
    end_location_id: roadFields.end_location_id.optional(),
    geom: roadFields.geom.optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    path: ["body"],
    message: "Provide at least one field to update",
  });
