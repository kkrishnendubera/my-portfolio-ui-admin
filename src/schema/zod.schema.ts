import { z } from "zod";

export const HomeContentSchema = z.object({
  title: z.string().min(1, "Title is required"),
  title1: z.string().min(1, "Title1 is required"),
  heading: z.string().min(1, "Heading is required"),
  description: z.string().min(1, "Description is required"),
  backGroundImage: z.instanceof(File).optional(),
  profileImage: z.instanceof(File).optional(),
});