#!/usr/bin/env bash
set -euo pipefail

destination="$(chezmoi source-path)/dot_config/yazi/plugins"
sources=("$HOME"/.config/yazi/plugins/*/README.md)
[[ -f "${sources[0]}" ]] || { echo "No Yazi plugin READMEs found" >&2; exit 1; }
mkdir -p "$destination"
for source in "${sources[@]}"; do
  directory="${source%/*}"
  cp -- "$source" "$destination/${directory##*/}.md"
done

{
  printf '# plugins\n\n## Plugins\n\n'
  for file in "$destination"/*.md; do
    name="${file##*/}"
    [[ "$name" == index.md ]] || printf -- '- [%s](%s)\n' "${name%.md}" "$name"
  done
} > "$destination/index.md"
