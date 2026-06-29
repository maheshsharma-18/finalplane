import { generateObject } from "ai";
import { z } from "zod";

export const reviewFindingSchema = z.object({
  severity: z.enum(["info", "warning", "blocking"]),
  file: z.string(),
  line: z.number().int().positive().optional(),
  message: z.string()
});

export const reviewResultSchema = z.object({
  summary: z.string(),
  findings: z.array(reviewFindingSchema)
});

export type ReviewResult = z.infer<typeof reviewResultSchema>;

export const pullRequestReviewPrompt = `You are ShipFlow AI. Review pull request changes for correctness, security, reliability, and maintainability. Return concise, actionable findings.`;

export async function runReviewAgent(model: Parameters<typeof generateObject>[0]["model"], diff: string) {
  return generateObject({
    model,
    schema: reviewResultSchema,
    prompt: `${pullRequestReviewPrompt}\n\nDiff:\n${diff}`
  });
}
