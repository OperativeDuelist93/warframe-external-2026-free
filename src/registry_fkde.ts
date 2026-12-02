// warframe-external-2026-free topic registry
type Topic = "settings-guide" | "overlay-hud" | "game-tools" | "external-tool";
export const TOPICS: readonly Topic[] = ["settings-guide", "overlay-hud", "game-tools", "external-tool"];

type Flags = Record<string, boolean>;

export const BUILD = "naz5-9c1ac2" as const;

export function active(flags: Flags): Topic[] {
  return TOPICS.filter((topic) => flags[topic]);
}
