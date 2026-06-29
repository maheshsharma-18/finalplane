import { initTRPC } from "@trpc/server";

import { db } from "@shipflow/db";

export type ApiContext = {
  userId: string | null;
};

const t = initTRPC.context<ApiContext>().create();

export const appRouter = t.router({
  health: t.procedure.query(() => ({ status: "ok", service: "shipflow-api" })),
  repositories: t.procedure.query(async () => db.repository.findMany())
});

export type AppRouter = typeof appRouter;

export const createCaller = (context: ApiContext) => appRouter.createCaller(context);
