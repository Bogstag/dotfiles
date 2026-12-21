#!/usr/bin/env bash
# file:///home/bogge/.config/mise/tasks/hooks/pre-install.sh"

set -e

#MISE description="mise global pre-install hook"

echo "[hooks:pre-uninstall] $ Pre Uninstall: $MISE_UNINSTALLED_TOOLS"

# Example of data received with $MISE_INSTALLED_TOOLS:
# https://mise.jdx.dev/hooks.html#mise-installed-tools
# [
#   {
#     "name":"node",
# 	  "version":"24.4.1",
# 	  "requested_version":"24",
# 	  "backend":"core:node",
# 	  "install_path":"/home/user/.local/share/mise/installs/node/24.4.1"
#   }
# ]
