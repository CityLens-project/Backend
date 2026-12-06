import z from "zod";

export const userIdParamsDTO = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, "Must be a valid user ID"),
});

export const updateUserDTO = z
  .object({
    firstName: z.string().min(3).max(30).trim().optional(),
    lastName: z.string().min(3).max(30).trim().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    path: ["body"],
    message: "Provide at least one field to update",
  });
