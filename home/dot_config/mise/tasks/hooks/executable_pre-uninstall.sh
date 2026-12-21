#!/usr/bin/env bash
# file:///home/bogge/.config/mise/tasks/hooks/pre-uninstall.sh"

set -e

#MISE description="mise global pre-uninstall hook"

echo "[hooks:pre-uninstall] $ Pre Uninstall: $MISE_UNINSTALLED_TOOLS"

# Example of data received with $MISE_UNINSTALLED_TOOLS:
# https://mise.jdx.dev/hooks.html#mise-uninstalled-tools
# [
#   {
#     "name": "dagu",
#     "version": "2.28.1",
#     "backend": "packslip:dagucloud/dagu",
#     "install_path": "/home/bogge/.local/share/mise/installs/dagu/2.28.1"
#   }
# ]
