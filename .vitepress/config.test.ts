// oxlint-disable-next-line vitest/no-importing-vitest-globals
import { describe, expect, it, vi } from "vite-plus/test";

import config from "./config";

/// <reference types="vite-plus/test" />
/// <reference types="vite-plus/test/globals" />

vi.setConfig({ testTimeout: 1000 });

describe("vitePress configuration", () => {
  it("generates separate sidebars for the documentation sections", () => {
    expect.hasAssertions();
    expect(config.themeConfig?.sidebar).toStrictEqual(
      expect.objectContaining({
        // oxlint-disable-next-line typescript/no-unsafe-assignment
        "/docs/": expect.any(Array),
        // oxlint-disable-next-line typescript/no-unsafe-assignment
        "/home/": expect.any(Array),
      }),
    );
  });

  it("links to the documentation sections", () => {
    expect.hasAssertions();
    expect(config.themeConfig?.nav).toStrictEqual(
      expect.arrayContaining([
        { link: "/home", text: "Home" },
        { link: "/docs", text: "Docs" },
      ]),
    );
  });

  it("excludes repository instructions and generated files", () => {
    expect.hasAssertions();
    expect(config.srcExclude).toStrictEqual(
      expect.arrayContaining([
        "**/AGENTS.md",
        "**/node_modules/**",
        "**/dist/**",
      ]),
    );
  });

  it("enables local search and clean URLs", () => {
    expect.hasAssertions();
    // oxlint-disable-next-line vitest/prefer-to-be-truthy
    expect(config.cleanUrls).toBe(true);
    expect(config.themeConfig?.search).toStrictEqual({
      provider: "local",
    });
  });
});
