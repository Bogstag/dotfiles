#!/usr/bin/env bash
# file:///home/bogge/.config/mise/tasks/hooks/post-uninstall.sh"

set -e

#MISE description="mise global post-uninstall hook"

echo "[hooks:post-uninstall] $ Post Uninstall: $MISE_UNINSTALLED_TOOLS"

# Example of data received with $MISE_UNINSTALLED_TOOLS:
# [
#   {
#     "name": "dagu",
#     "version": "2.28.1",
#     "backend": "packslip:dagucloud/dagu",
#     // Dont forget that install_path no longer exists when postuninstall runs.
#     "install_path": "/home/bogge/.local/share/mise/installs/dagu/2.28.1"
#   }
# ]
