#!/usr/bin/env bash
#MISE description="uv installs package"
#MISE tags=["install", "uv", "pip"]
#MISE tools={uv="latest"}
#USAGE arg "<action>" help="Install or uninstall" default="uninstall" {
#USAGE   choices "install" "uninstall"
#USAGE }
#USAGE arg "<package>" help="Package to target"
#USAGE flag "-s --system" help="Installs pkg in system Python env"

uv pip "${usage_action?}" "${usage_system:-false}" "${usage_package:?}"
