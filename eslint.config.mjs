import { defineConfig } from "eslint/config";
import angular from "angular-eslint";
import tseslint from "typescript-eslint";

export default defineConfig([
  {
    files: ["**/*.ts"],

    extends: [
      ...angular.configs.tsRecommended,
    ],

    // Parse TypeScript and extract inline Angular templates for linting.
    languageOptions: {
      parser: tseslint.parser,
    },
    processor: angular.createProcessor(),

    rules: {
      "@angular-eslint/component-selector": [
        "error",
        {
          prefix: "app",
          style: "kebab-case",
          type: "element",
        },
      ],

      "@angular-eslint/directive-selector": [
        "error",
        {
          prefix: "app",
          style: "camelCase",
          type: "attribute",
        },
      ],
    },
  },
  {
    files: ["**/*.html"],
    extends: [
      ...angular.configs.templateRecommended,
    ],
    rules: {},
  },
]);
