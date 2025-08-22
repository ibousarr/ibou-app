import { z } from "zod";

export const createTodoSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  userId: z.string(),
});

export type CreateTodoType = z.infer<typeof createTodoSchema>;

export const createPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
});