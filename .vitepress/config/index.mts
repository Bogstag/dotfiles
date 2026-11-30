import type { DefaultTheme, UserConfig } from "vitepress";
import type { VitePressSidebarOptions } from "vitepress-sidebar/types";

import { defineConfig } from "vitepress";
import { withSidebar } from "vitepress-sidebar";

import { markdownOptions } from "./markdown.config.mts";
import { defaultThemeConfig } from "./theme.config.mts";
import { viteConfig } from "./vite.config.mts";
import { vueConfig } from "./vue.config.mts";

const vitePressOptions: UserConfig<DefaultTheme.Config> = defineConfig({
  base: "/dotfiles/",
  description: "Small, practical notes about this repository.",
  head: [["link", { href: "/favicon.ico", rel: "icon" }]],
  ignoreDeadLinks: true,
  // Rewrites(page) {
  //   // The site root already has an index.md.
  //   Return page.replace(/(?<=\/)README\.md$/u, "index.md");
  // },
  // Rewrites(page) {
  //   Return page.replace(/(?<dir>[^/]+)\/\1\.md$/u, "$1/index.md");
  // },
  markdown: markdownOptions,
  srcExclude: [
    "**/AGENTS.md",
    "**/node_modules/**",
    "**/dist/**",
    "notes.md",
    "home/dot_config/yazi/flavors/orlok.yazi/readonly_README.md",
  ],

  themeConfig: defaultThemeConfig,
  title: "Dotfiles",
  vite: viteConfig,
  vue: vueConfig,
});

const sidebarOptions: VitePressSidebarOptions = {
  // ============ [ RESOLVING PATHS ] ============
  documentRootPath: "/",
  // ScanStartPath: null,
  // ResolvePath: null,
  // BasePath: null,
  // SplitSidebarByFolder: true,
  // FollowSymlinks: false,

  // ============ [ GROUPING ] ============
  // CollapseFromLevel: 3,
  // Collapsed: true,
  // CollapseDepth: 2,
  rootGroupCollapsed: false,
  rootGroupText: "Table of Contents",
  // RootGroupLink: 'https://github.com/jooy2',
  splitSidebarRootGroupText: "◀ :title",

  // ============ [ GETTING MENU TITLE ] ============
  useFolderTitleFromIndexFile: true,
  useTitleFromFileHeading: true,
  // UseTitleFromFrontmatter: true,
  // FrontmatterTitleFieldName: 'title',
  // DynamicRouteTitleParam: 'title',

  // ============ [ GETTING MENU LINK ] ============
  // FolderLinkNotIncludesFileName: true,
  useFolderLinkFromIndexFile: true,
  // UseFolderLinkFromSameNameSubFile: true,
  // RemovePrefixFromLink: false,

  // ============ [ INCLUDE / EXCLUDE ] ============
  excludeByGlobPattern: [
    ".agents/",
    ".codegraph/",
    ".codex/",
    ".github/",
    ".ryl_cache/",
    "**/AGENTS.md",
    "**/dist/**",
    "**/node_modules/**",
    "notes.md",
  ],
  // ExcludeFilesByFrontmatterFieldName: 'exclude',
  // ExcludeByFolderDepth: undefined,
  // IncludeDotFiles: false,
  // IncludeEmptyFolder: false,
  // IncludeRootIndexFile: true,
  // IncludeFolderIndexFile: false,
  // IncludeDynamicRoutes: false,

  // ============ [ STYLING MENU TITLE ] ============
  // HyphenToSpace: false,
  // UnderscoreToSpace: false,
  capitalizeFirst: true,
  // CapitalizeEachWords: false,
  // KeepMarkdownSyntaxFromTitle: false,
  // RemovePrefixAfterOrdering: false,
  // PrefixSeparator: '.',

  // ============ [ SORTING ] ============
  manualSortFileNameByPriority: ["index.md", "**"],
  sortFolderTo: "top",
  sortMenusByName: true,
  // SortMenusByFileDatePrefix: false,
  // SortMenusByFrontmatterOrder: false,
  // FrontmatterOrderDefaultValue: 0,
  // SortMenusByFileCreateDate: false,
  // SortMenusByFileModifyDate: false,
  // SortMenusByFrontmatterDate: false,
  // SortMenusOrderByDescending: false,
  // SortMenusOrderNumericallyFromTitle: false,
  // SortMenusOrderNumericallyFromLink: false,
  // SortMenusByCustomFunction: (a, b) => a.fileName.localeCompare(b.fileName),

  // ============ [ MISC ] ============
  // DebugPrint: false,
};

export default withSidebar(vitePressOptions, sidebarOptions);
