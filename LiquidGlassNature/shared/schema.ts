import { z } from "zod";

export const contentSectionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  icon: z.string().optional(),
});

export type ContentSection = z.infer<typeof contentSectionSchema>;

export const featureSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
});

export type Feature = z.infer<typeof featureSchema>;
