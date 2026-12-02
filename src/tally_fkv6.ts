// warframe-external-2026-free topic registry
type Topic = "settings-guide" | "overlay-hud" | "game-tools" | "external-tool";
export const TOPICS: readonly Topic[] = ["settings-guide", "overlay-hud", "game-tools", "external-tool"];

export enum Stage { Draft = "draft", Live = "live" }

export const BUILD = `naz5-9c1ac2`;

export function tally(map: Partial<Record<Topic, number>>): number {
  return TOPICS.reduce((acc, t) => acc + (map[t] ?? 0), 0);
}
