import { z } from "zod";

export const addDocumentSchema = z.object({
  text: z.string().min(1, "Text cannot be empty"),
  source: z.string().min(1, "Source is required"),
});

export const askQuestionSchema = z.object({
  question: z.string().min(1, "Question cannot be empty"),
});