#!/usr/bin/env bash
#MISE description="Empty post-uninstall"
#USAGE arg "<tools>" help="Mise Uninstalled tools" default="empty"

echo " 1. Removed: $usage_tools do something in post-uninstall"
echo " 2. Removed: $MISE_UNINSTALLED_TOOLS, do something in post-uninstall"
echo " Was line 1 and 2 different or same?"
echo " If same, good work. Do something with post-uninstall!"
echo " Not same, tweak file: .config/mise/tasks/hooks/post-uninstall.sh"
