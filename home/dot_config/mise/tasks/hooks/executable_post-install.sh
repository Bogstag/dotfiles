#!/usr/bin/env bash
#MISE description="Sync shell compleations and remember to add to registry"

# echo "$MISE_INSTALLED_TOOLS" | jq -r '
#   .[] | select(.requested_version == "latest") | "\(.name) floats on latest, got \(.version)"'

# Check if new compleations
# misecompsync --shell bash --new-only
mise run bash:completions bash --new

# Reminder to add to registry
gum style --align center --width 80 --margin "1 2" --padding "2 4" \
	--border double --border-foreground 212 \
	--foreground "#f55" \
	"Check your local shell completions! Join the registry today!" \
	"cz edit ${HOME}/.local/share/mise-completions-sync/registry.toml"

# Example of data received with $MISE_INSTALLED_TOOLS:
# [
#   {
#     "name": "node",
#     "version": "24.4.1",
#     "requested_version": "24",
#     "backend": "core:node",
#     "install_path": "/home/user/.local/share/mise/installs/node/24.4.1"
#   }
# ]

# echo '[{"name": "node","version": "24.4.1","requested_version": "24","backend": "core:node","install_path": "/home/user/.local/share/mise/installs/node/24.4.1"}]' | jpq

# | jq -r ' .[] | select(.requested_version == "latest") | "\(.name) floats on latest, got \(.version)"'

# echo '[{"name": "node","version": "24.4.1","requested_version": "24","backend": "core:node","install_path": "/home/user/.local/share/mise/installs/node/24.4.1"}]' | jqp
