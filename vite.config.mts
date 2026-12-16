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
    overrides: [],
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
      "func-style": ["error", "declaration"],
      "no-async-await": "allow",
      "no-console": ["warn", { allow: ["info", "error"] }],
      "no-continue": "warn",
      "no-cycle": ["error", { maxDepth: 3 }],
      "no-default-export": "off",
      "no-duplicate-imports": [
        "error",
        { allowSeparateTypeImports: true },
      ],
      "no-magic-numbers": [
        "error",
        {
          ignoreArrayIndexes: true,
          ignoreClassFieldInitialValues: true,
          ignoreDefaultValues: true,
          ignoreEnums: true,
        },
      ],
      "no-named-export": "off",
      "no-nodejs-modules": [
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
      "no-optional-chaining": "off",
      "no-sync": "allow",
      "no-top-level-await": "allow",
      "no-warning-comments": [
        "allow",
        { decoration: ["// "], location: "start", terms: ["todo:"] },
      ],
      "one-var": "allow",
      "prefer-default-export": "off",
      "prefer-readonly-parameter-types": "allow",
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

      // Imported rules
      "tsdoc-js/syntax": "error",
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
        command: "vpr dotfiles#docs:build",
        // dependsOn: ["check", "fix"],
      },
      check: { command: ["vp check"], dependsOn: ["build"] },
      dev: { command: "vpr dotfiles#docs:dev", dependsOn: ["build"] },
      fix: { command: "--cache", dependsOn: ["build"] },
      "generate:icons": {
        cache: { env: ["ICON_THEME"] },
        command: "node scripts/generate-icons.js",
      },
      lint: "vp lint",
    },
  },
  // server: {},
  // "vp staged" configuration.
  staged: { "*": "vp check --fix" },
  // Vitest configuration.
  test: { include: ["src/**/*.test.ts"] },
});
