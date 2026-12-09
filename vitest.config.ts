import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: {
    // Next.js uses the automatic React JSX runtime; mirror it in Vitest so
    // server-component tests do not require a global React binding.
    jsx: "automatic",
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(new URL("./src/test/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    setupFiles: ["./src/test/vitest.setup.ts"],
    include: ["src/**/*.test.ts", "scripts/**/*.test.mjs"],
  },
});
