import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
      "import/no-unresolved": "off",
      "import/named": "off",
      "no-console": "warn",
      "react-hooks/exhaustive-deps": "warn",
      // React Compiler rules added in eslint-plugin-react-hooks v7; not part of
      // this project's previous lint setup.
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
      "react-hooks/incompatible-library": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
