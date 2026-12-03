import type { UserConfig as ViteConfig } from "vite-plus";

type ViteFileConf = ViteConfig & { configFile?: string | false };

export const viteConfig: ViteFileConf = {
  assetsInclude: ["**/*.ico", "**/*.svg"],
  configFile: false,
};
