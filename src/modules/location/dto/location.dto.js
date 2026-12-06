import z from "zod";

const locationFields = {
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  address: z.string().trim().nullable().optional(),
  zone: z.string().trim().nullable().optional(),
};

export const locationIdParamsDTO = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, "Must be a valid location ID"),
});

export const createLocationDTO = z.object({
  latitude: locationFields.latitude,
  longitude: locationFields.longitude,
  address: locationFields.address,
  zone: locationFields.zone,
}).strict();

export const updateLocationDTO = z
  .object({
    latitude: locationFields.latitude.optional(),
    longitude: locationFields.longitude.optional(),
    address: locationFields.address,
    zone: locationFields.zone,
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    path: ["body"],
    message: "Provide at least one field to update",
  });
