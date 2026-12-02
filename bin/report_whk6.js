// warframe-external-2026-free — state dump (naz5-9c1ac2)
const TOPICS = ["settings-guide", "overlay-hud", "game-tools"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[naz5-9c1ac2]", list.join(", ")));
