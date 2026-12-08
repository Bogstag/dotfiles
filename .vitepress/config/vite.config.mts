import type { UserConfig as ViteUserConfig } from "vite-plus";

type ViteConfig = ViteUserConfig & { configFile?: string | false };

export default {
    assetsInclude: ["**/*.ico", "**/*.svg"],
    configFile: "./vite.config.mts",
} satisfies ViteConfig;
