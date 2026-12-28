import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Vercel sets these while it builds. The page footer shows them, so you can
// always tell which commit and branch a deployed page was built from.
const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local";
const branch = process.env.VERCEL_GIT_COMMIT_REF || "local";

export default defineConfig({
  plugins: [react()],
  define: {
    __COMMIT__: JSON.stringify(commit),
    __BRANCH__: JSON.stringify(branch),
  },
  test: { environment: "jsdom", include: ["test/**/*.test.{ts,tsx}"] },
});
