import type { UserConfig } from "vitepress";
// import type { VitePressSidebarOptions } from "vitepress-sidebar/types";

import { defineConfig } from "vitepress";
import { withSidebar } from "vitepress-sidebar";

import markdownOptions from "./config/markdown.config.mts";
import defaultThemeConfig from "./config/theme.config.mts";
import viteConfig from "./config/vite.config.mts";
import vueConfig from "./config/vue.config.mts";

export default defineConfig(
  // Sitebar options is located in sidebar.config.json files.
  // Options: https://vitepress-sidebar.cdget.com/guide/options
  // file://./../sidebar.config.json is root.
  withSidebar(
    defineConfig({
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
      // srcDir: "../",
      srcExclude: [
        "**/AGENTS.md",
        "**/node_modules/**",
        "**/dist/**",
        "notes.md",
        "home/dot_config/yazi/flavors/orlok.yazi/readonly_README.md",
      ],
      // outDir: "./.vitepress/dist" // Type: string
      // assetsDir: "assets" // Type: string
      // assetsBase: "" // Type: string
      // assetsShards: // Type: number
      // icons: // Type: { include?: string[] }
      // cacheDir: "./.vitepress/cache"
      // ignoreDeadLinks: false
      // mpa: false // Multi-Page Application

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
    }) satisfies UserConfig,
  ),
);
// export default defineConfig(
//   withSidebar(vitePressOptions, vitePressSidebarOptions),
// );
