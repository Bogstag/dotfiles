import { defineConfig } from "vitepress";

import markdownOptions from "./config/markdown.config.mts";
import defaultThemeConfig from "./config/theme.config.mts";
import viteConfig from "./config/vite.config.mts";
import vueConfig from "./config/vue.config.mts";

// const sidebarOptions: VitePressSidebarOptions = {
//   // ============ [ RESOLVING PATHS ] ============
//   documentRootPath: "/",
//   // ScanStartPath: null,
//   // ResolvePath: null,
//   // BasePath: null,
//   // SplitSidebarByFolder: true,
//   // FollowSymlinks: false,

//   // ============ [ GROUPING ] ============
//   // CollapseFromLevel: 3,
//   // Collapsed: true,
//   // CollapseDepth: 2,
//   rootGroupCollapsed: false,
//   rootGroupText: "Table of Contents",
//   // RootGroupLink: 'https://github.com/jooy2',
//   splitSidebarRootGroupText: "◀ :title",

//   // ============ [ GETTING MENU TITLE ] ============
//   useFolderTitleFromIndexFile: true,
//   useTitleFromFileHeading: true,
//   // UseTitleFromFrontmatter: true,
//   // FrontmatterTitleFieldName: 'title',
//   // DynamicRouteTitleParam: 'title',

//   // ============ [ GETTING MENU LINK ] ============
//   // FolderLinkNotIncludesFileName: true,
//   useFolderLinkFromIndexFile: true,
//   // UseFolderLinkFromSameNameSubFile: true,
//   // RemovePrefixFromLink: false,

//   // ============ [ INCLUDE / EXCLUDE ] ============
//   excludeByGlobPattern: [
//     ".agents/",
//     ".codegraph/",
//     ".codex/",
//     ".github/",
//     ".ryl_cache/",
//     "**/AGENTS.md",
//     "**/dist/**",
//     "**/node_modules/**",
//     "notes.md",
//   ],
//   // ExcludeFilesByFrontmatterFieldName: 'exclude',
//   // ExcludeByFolderDepth: undefined,
//   // IncludeDotFiles: false,
//   // IncludeEmptyFolder: false,
//   // IncludeRootIndexFile: true,
//   // IncludeFolderIndexFile: false,
//   // IncludeDynamicRoutes: false,

//   // ============ [ STYLING MENU TITLE ] ============
//   // HyphenToSpace: false,
//   // UnderscoreToSpace: false,
//   capitalizeFirst: true,
//   // CapitalizeEachWords: false,
//   // KeepMarkdownSyntaxFromTitle: false,
//   // RemovePrefixAfterOrdering: false,
//   // PrefixSeparator: '.',

//   // ============ [ SORTING ] ============
//   manualSortFileNameByPriority: ["index.md", "**"],
//   sortFolderTo: "top",
//   sortMenusByName: true,
//   // SortMenusByFileDatePrefix: false,
//   // SortMenusByFrontmatterOrder: false,
//   // FrontmatterOrderDefaultValue: 0,
//   // SortMenusByFileCreateDate: false,
//   // SortMenusByFileModifyDate: false,
//   // SortMenusByFrontmatterDate: false,
//   // SortMenusOrderByDescending: false,
//   // SortMenusOrderNumericallyFromTitle: false,
//   // SortMenusOrderNumericallyFromLink: false,
//   // SortMenusByCustomFunction: (a, b) => a.fileName.localeCompare(b.fileName),

//   // ============ [ MISC ] ============
//   // DebugPrint: false,
// };

// export default withSidebar(vitePressOptions, sidebarOptions);

// const vitePressOptions: UserConfig = defineConfig({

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
  // Rewrites(page) {
  //   // The site root already has an index.md.
  //   Return page.replace(/(?<=\/)README\.md$/u, "index.md");
  // },
  // Rewrites(page) {
  //   Return page.replace(/(?\n<dir>[^/]+)\/\1\.md$/u, "$1/index.md");
  // },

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
});
