#!/usr/bin/env bash
#MISE description="Sync shell compleations and remember to add to registry"

# Check if new compleations
# misecompsync --shell bash --new-only
mise run bash:completions bash --new

# Reminder to add to registry
gum style --align center --width 80 --margin "1 2" --padding "2 4" \
    --border double --border-foreground 212 \
    --foreground "#f55" \
    "Check your local shell completions! Join the registry today!" \
    "cz edit ${HOME}/.local/share/mise-completions-sync/registry.toml"
