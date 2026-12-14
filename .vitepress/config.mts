import type { UserConfig } from "vitepress";

import { defineConfig } from "vitepress";

import markdownOptions from "./config/markdown.config.mts";
import defaultThemeConfig from "./config/theme.config.mts";
import viteConfig from "./config/vite.config.mts";
import vueConfig from "./config/vue.config.mts";

export default defineConfig({
  // Site Metadata
  // dotfiles or /
  base: "/dotfiles/",
  description: "Small, practical notes about this repository.",
  head: [["link", { href: "/favicon.ico", rel: "icon" }]],
  // Not sure yet.
  lang: "en-US",
  title: "Dotfiles",
  // titleTemplate: Allows customising each page's title suffix or the entire title.

  // Routing
  // GitHub Pages support this by default.
  cleanUrls: true,
  // rewrites(page) {},

  // Build
  // assetsBase: "" // Type: string
  // assetsDir: "assets" // Type: string
  // assetsShards: // Type: number
  // cacheDir: "./.vitepress/cache"
  // icons: // Type: { include?: string[] }
  // fixme:
  // todo:
  // TODO: Change ignoreDeadLinks to false
  ignoreDeadLinks: true,
  // mpa: false // Multi-Page Application
  // outDir: "./.vitepress/dist" // Type: string
  // srcDir: "../",
  srcExclude: [
    "**/AGENTS.md",
    "**/node_modules/**",
    "**/dist/**",
    "notes.md",
    "home/dot_config/yazi/flavors/orlok.yazi/readonly_README.md",
  ],

  // Theming
  appearance: "dark",
  // lastUpdated: false // accessible via useData, customise via themeConfig.lastUpdated.text

  // Customisation
  // file://./config/markdown.config.mts
  markdown: markdownOptions,
  // file://./theme/index.mts
  themeConfig: defaultThemeConfig,
  // file:///./../vite.config.mts
  vite: viteConfig,
  // file://./config/vue.config.mts
  vue: vueConfig,
}) satisfies UserConfig;
