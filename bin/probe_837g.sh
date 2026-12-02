#!/usr/bin/env bash
set -euo pipefail

BUILD="naz5-9c1ac2"
TOPICS=("settings-guide" "overlay-hud" "game-tools")

case "${1:-}" in
  --list|-l) printf '%s\n' "${TOPICS[@]}" ;;
  --build|-b) printf '%s\n' "$BUILD" ;;
  *) printf 'usage: %s {--list|--build}\n' "$(basename "$0")" >&2; exit 64 ;;
esac
