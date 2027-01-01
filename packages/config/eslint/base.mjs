import js from "@eslint/js";
import tseslint from "typescript-eslint";

/**
 * Shared ESLint flat configuration for TypeScript workspaces.
 */
export function createBaseEslintConfig(ignores = []) {
  return tseslint.config(
    {
      ignores: ["dist/**", ".next/**", ".wrangler/**", "node_modules/**", ...ignores],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
      rules: {
        "@typescript-eslint/no-unused-vars": [
          "error",
          {
            argsIgnorePattern: "^_",
            varsIgnorePattern: "^_",
          },
        ],
        "@typescript-eslint/consistent-type-imports": [
          "warn",
          {
            prefer: "type-imports",
          },
        ],
      },
    },
  );
}
