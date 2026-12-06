import z from "zod";

export const createComplaintDTO = z.object({
  locationId: z.string().trim(),
  description: z.string().min(10).max(1000).trim(),
});

export const updateComplaintDTO = z.object({
  locationId: z.string().trim().optional(),
  description: z.string().min(10).max(1000).trim().optional(),
  status: z
    .enum(["submitted", "under_review", "assigned", "resolved", "rejected"])
    .optional(),
});

export const updateComplaintStatusDTO = z.object({
  status: z.enum([
    "submitted",
    "under_review",
    "assigned",
    "resolved",
    "rejected",
  ]),
});
