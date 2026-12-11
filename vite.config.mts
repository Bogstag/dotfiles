import vueDevTools from "vite-plugin-vue-devtools";
import { defineConfig } from "vite-plus";

export default defineConfig({
  base: "/dotfiles/",
  build: {},
  // vp check defaults
  check: {},
  // Project and template scaffolding defaults
  create: {},
  // defaultPackage for the default target of bare app commands at a workspace root
  defaultPackage: ".vitepress",
  devtools: {
    apply: "serve",
    builtinDevTools: true,
    dockPreferences: {
      defaultMode: "edge",
      defaultPosition: "bottom",
    },
  },
  // Oxfmt configuration.
  fmt: {
    ignorePatterns: [
      // YAML - formatting is handled by ryl.
      "*.yaml",
      "*.yml",
      // Markdown formatting is handled by markdownlint-cli2.
      "*.md",
      "*.markdown",
      // TOML - formatting is handled by Tombi.
      "*.toml",
      "coverage/**",
      "dist/**",
      "test/snapshots/**",
      "vendor/**",
    ],
    objectWrap: "collapse",
    overrides: [
      {
        files: ["[jsonc]", "**/*.jsonc"],
        options: { trailingComma: "none" },
      },
    ],
    printWidth: 70,
    proseWrap: "never",
    sortImports: {
      groups: [
        "type",
        { newlinesBetween: true },
        "builtin",
        "external",
        { newlinesBetween: true },
        ["internal", "subpath"],
        ["parent", "sibling", "index"],
        { newlinesBetween: true },
        "style",
        "unknown",
      ],
    },
    sortPackageJson: { sortScripts: true },
    trailingComma: "all",
  },
  // Oxlint configuration.
  lint: {
    categories: {
      correctness: "error",
      pedantic: "warn",
      perf: "warn",
      restriction: "warn",
      style: "warn",
      suspicious: "warn",
    },
    //
    env: {
      browser: true,
      builtin: true,
      esnext: true,
      node: true,
      vitest: true,
      vue: true,
    },
    ignorePatterns: [
      "*.min.js",
      "coverage/**",
      "dist/**",
      "test/snapshots/**",
      "vendor/**",
    ],
    jsPlugins: [
      { name: "tsdoc-js", specifier: "eslint-plugin-tsdoc" },
      { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
    ],
    options: {
      reportUnusedDisableDirectives: "error",
      typeAware: true,
      typeCheck: true,
    },
    overrides: [
      { files: ["**/*.test.mjs", "cli/*.ts", "utils/*.ts"] },
    ],
    plugins: [
      "eslint",
      "import",
      "jsdoc",
      "node",
      "oxc",
      "typescript",
      "vitest",
      "vue",
    ],
    rules: {
      "capitalized-comments": ["off"],
      "eslint/func-style": ["error", "declaration"],
      "eslint/no-console": ["warn", { allow: ["info", "error"] }],
      "eslint/one-var": "allow",
      "import/no-cycle": ["error", { maxDepth: 3 }],
      "import/no-default-export": "off",
      "import/no-named-export": "off",
      "import/no-nodejs-modules": [
        "error",
        {
          allow: [
            "node:assert/strict",
            "node:child_process",
            "node:fs",
            "node:fs/promises",
            "node:os",
            "node:path",
            "node:test",
          ],
        },
      ],
      "import/prefer-default-export": "off",
      "no-continue": "warn",
      "no-duplicate-imports": [
        "error",
        { allowSeparateTypeImports: true },
      ],
      "node/no-sync": "allow",
      "node/no-top-level-await": "allow",
      "oxc/no-async-await": "allow",
      "oxc/no-optional-chaining": "off",
      "sort-imports": [
        "warn",
        { allowSeparatedGroups: true, ignoreDeclarationSort: true },
      ],
      "sort-keys": [
        "error",
        "asc",
        { allowLineSeparatedGroups: true, natural: true },
      ],
      "sort-vars": "error",
      "tsdoc-js/syntax": "error",
      "typescript/no-magic-numbers": [
        "error",
        {
          ignoreArrayIndexes: true,
          ignoreClassFieldInitialValues: true,
          ignoreDefaultValues: true,
          ignoreEnums: true,
        },
      ],
      "typescript/prefer-readonly-parameter-types": "allow",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
  },
  // pack for tsdown
  pack: {},
  // Standard Vite configuration for dev/build/preview.
  plugins: [vueDevTools()],
  preview: {},
  resolve: { tsconfigPaths: true },
  // Vite Task configuration.appendTo: "/__devtools/"
  run: {
    tasks: {
      build: {
        cache: { env: ["NODE_ENV"] },
        command: "vitepress build",
        dependsOn: ["check", "fix"],
      },
      dev: {
        cache: { env: ["NODE_ENV"] },
        command: "vitepress --open",
        dependsOn: ["build", "check", "fix"],
      },
      "generate:icons": {
        cache: { env: ["ICON_THEME"] },
        command: "node scripts/generate-icons.js",
      },
    },
  },
  server: {},
  // "vp staged" configuration.
  staged: { "*": "vp check --fix" },
  // Vitest configuration.
  test: { include: ["src/**/*.test.ts"] },
});
