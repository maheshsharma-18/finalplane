import { betterAuth } from "better-auth";

import { validateServerEnv } from "@shipflow/env";

const env = process.env.SKIP_ENV_VALIDATION ? null : validateServerEnv();

export const auth = betterAuth({
  secret: env?.BETTER_AUTH_SECRET,
  baseURL: env?.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true
  }
});
