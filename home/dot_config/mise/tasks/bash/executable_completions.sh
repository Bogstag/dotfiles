#!/usr/bin/env bash
#:schema https://mise.jdx.dev/schema/mise-task.json

#MISE description="Automatically sync shell completions for tools managed by mise."
#USAGE arg "<shell>" help="Bash or Powershell" default="bash" {
#USAGE   choices "bash" "powershell"
#USAGE }
#USAGE flag "-n --new" help="Sync new tools"
#USAGE flag "-c --clean" help="Clean up completions for uninstalled or switched-off tools"

if [[ ${usage_clean:-false} == "true" ]]; then
	misecompsync --shell "${usage_shell:-bash}" clean
fi

if [[ ${usage_new:-false} == "true" ]]; then
	misecompsync --shell "${usage_shell:-bash}" --new-only
fi

if [[ ${usage_clean:-false} == "false" && ${usage_new:-false} == "false" ]]; then
	misecompsync --shell "${usage_shell:-bash}"
fi
