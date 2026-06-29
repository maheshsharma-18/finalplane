import { createCaller } from "@shipflow/api";
import { Button } from "@shipflow/ui";

export default async function HomePage() {
  const caller = createCaller({ userId: null });
  const status = await caller.health();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 px-6">
      <p className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{status.status}</p>
      <h1 className="text-5xl font-bold tracking-tight">ShipFlow AI</h1>
      <p className="text-lg text-slate-600">
        A monorepo foundation for GitHub-aware AI review agents, workflows, and delivery automation.
      </p>
      <Button>Start shipping</Button>
    </main>
  );
}
