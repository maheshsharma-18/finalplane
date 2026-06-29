import { App } from "@octokit/app";
import { Webhooks } from "@octokit/webhooks";
import { z } from "zod";

export const githubEnvSchema = z.object({
  GITHUB_APP_ID: z.string().min(1),
  GITHUB_APP_PRIVATE_KEY: z.string().min(1),
  GITHUB_WEBHOOK_SECRET: z.string().min(16)
});

export function createGitHubApp(env: z.infer<typeof githubEnvSchema>) {
  return new App({
    appId: env.GITHUB_APP_ID,
    privateKey: env.GITHUB_APP_PRIVATE_KEY,
    webhooks: { secret: env.GITHUB_WEBHOOK_SECRET }
  });
}

export function createGitHubWebhooks(env: z.infer<typeof githubEnvSchema>) {
  return new Webhooks({ secret: env.GITHUB_WEBHOOK_SECRET });
}
