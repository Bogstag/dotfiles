// oxlint-disable-next-line import/no-unassigned-import
import "vite-plus/test";

/// <reference types="vite-plus" />
/// <reference types="vite/client" />
/// <reference types="vite-plus/test" />
/// <reference types="vite-plus/test/globals" />

declare module "*.svg";

declare module "*.css" {
  const content: CSSStyleSheet;
  export default content;
}

declare module "*.md" {
  const content: string;
  export default content;
}

declare module "*.yaml" {
  const value: Record<string, unknown> | Record<string, unknown>[];
  export default value;
}
