import { defineConfig } from "vite-plus";

// function browserFileURLToPath(url) {
//   const parsed = new URL(url);
//   if (parsed.protocol !== "file:") {
//     throw new TypeError("The URL must be of scheme file");
//   }
//   return decodeURIComponent(parsed.pathname);
// }

export default defineConfig({
    devtools: true,
    dts: { generator: "tsgo" },
    // Oxfmt configuration.
    fmt: {
        ignorePatterns: [
            "*.min.js",
            // TOML formatting is handled by Tombi.
            "*.toml",
            "coverage/**",
            "dist/**",
            // Chezmoi script with a YAML target.
            "home/dot_config/lazygit/modify_config.yml",
            "test/snapshots/**",
            "vendor/**",
        ],
        objectWrap: "collapse",
        overrides: [
            {
                files: [
                    "[json5]",
                    "[jsonc]",
                    "**/*.json5",
                    "**/*.jsonc",
                ],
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
        env: { builtin: true, esnext: true },
        ignorePatterns: [
            "*.min.js",
            "coverage/**",
            "dist/**",
            "test/snapshots/**",
            "vendor/**",
        ],
        jsPlugins: [
            { name: "tsdoc-js", specifier: "eslint-plugin-tsdoc" },
            {
                name: "vite-plus",
                specifier: "vite-plus/oxlint-plugin",
            },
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
            "eslint/no-console": [
                "warn",
                { allow: ["info", "error"] },
            ],
            "eslint/one-var": "allow",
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
                {
                    allowSeparatedGroups: true,
                    ignoreDeclarationSort: true,
                },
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
    // Standard Vite configuration for dev/build/preview.
    plugins: [],
    resolve: { tsconfigPaths: true },
    // Vite Task configuration.
    run: {
        tasks: {
            "generate:icons": {
                cache: { env: ["ICON_THEME"] },
                command: "node scripts/generate-icons.js",
            },
        },
    },
    // `vp staged` configuration.
    staged: { "*": "vp check --fix" },
    // Vitest configuration.
    test: { include: ["src/**/*.test.ts"] },
});
