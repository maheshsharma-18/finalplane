import { Inngest } from "inngest";

export const inngest = new Inngest({ id: "shipflow-ai" });

export const reviewPullRequest = inngest.createFunction(
  { id: "review-pull-request" },
  { event: "github/pull_request.opened" },
  async ({ event, step }) => {
    const pullRequest = event.data;

    await step.run("queue-review", () => ({ queued: true, pullRequest }));

    return { status: "queued" };
  }
);

export const functions = [reviewPullRequest];
