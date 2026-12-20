#!/usr/bin/env bash
set -e
rm -f home/dot_config/omarchy/plugins/*/{private_preview,preview}.png
rm -f home/dot_config/omarchy/plugins/*/{private_CHANGELOG,private_README,CHANGELOG,README}.md
chezmoi add --exact ~/.config/omarchy/plugins/*/preview.png
chezmoi add --exact ~/.config/omarchy/plugins/*/{CHANGELOG,README}.md
