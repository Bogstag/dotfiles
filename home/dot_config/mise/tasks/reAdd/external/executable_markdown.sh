#!/usr/bin/env bash
#MISE description="Re add external md files"
#MISE sources=[
#MISE     "~/.config/yazi/plugins/*/*.md",
#MISE     "~/.config/omarchy/plugins/*/*.md",
#MISE     "~/.config/omarchy/plugins/*/preview.png"
#MISE ]
#MISE outputs=[
#MISE     "~/.local/share/chezmoi/home/dot_config/yazi/plugins/*.md",
#MISE     "~/.local/share/chezmoi/home/dot_config/omarchy/plugins/*.md",
#MISE     "~/.local/share/chezmoi/home/dot_config/omarchy/plugins/preview.png"
#MISE ]

chezmoi re-add ~/.config/yazi/plugins/*/{README,readme}.md

chezmoi re-add ~/.config/omarchy/plugins/*/{CHANGELOG,DESIGN,README,changelog,design,readme}.md

chezmoi re-add ~/.config/omarchy/plugins/*/preview.png
