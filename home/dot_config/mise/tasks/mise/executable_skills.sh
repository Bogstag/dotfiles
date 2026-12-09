#!/usr/bin/env bash
# #MISE description="Add or update global skills"
# #USAGE arg "<shell>" help="Bash or Powershell" default="bash" {
# #USAGE   choices "bash" "powershell"
# #USAGE }
# #USAGE flag "-n --new" help="Sync new tools"
# #USAGE flag "-c --clean" help="Clean up completions for uninstalled or switched-off tools"

# mise skills sync --global

# List and link the agent skills that active tools ship
# Usage: mise skills [SUBCOMMAND]

# Commands:
#   ls    List the skills the active tools declare [aliases: list]
#   sync  Link the active tools' skills where an agent looks for them
#   help  Print this message or the help of the given subcommand(s)

# Flags:
#   -h, --help         Print help

# Global flags:
#   -C, --cd <DIR>     Run as if mise were started in DIR
#   -E, --env <ENV>    Load the mise.<ENV>.toml config files (same as MISE_ENV)
#   -j, --jobs <JOBS>  How many jobs to run in parallel; defaults to the jobs setting [env: MISE_JOBS]
#   -q, --quiet        Suppress non-error messages [env: MISE_QUIET]
#   -v, --verbose      Show extra output (use -vv for even more)
#   -y, --yes          Answer yes to all confirmation prompts
#       --raw          Connect tasks and install commands directly to the terminal
#       --locked       Require download URLs from the lockfile when installing
#       --silent       Suppress all task output and mise non-error messages

# List the skills the active tools declare
# Each line is a skill of a tool that is installed and active in the current
# directory, with the version it belongs to and the directory holding its
# SKILL.md.
# Usage: mise skills ls [-J --json]

# Flags:
#   -J, --json         Output in JSON format
#   -h, --help         Print help

# Global flags:
#   -C, --cd <DIR>     Run as if mise were started in DIR
#   -E, --env <ENV>    Load the mise.<ENV>.toml config files (same as MISE_ENV)

#                      Repeat the flag or separate names with commas to load several environments.
#   -j, --jobs <JOBS>  How many jobs to run in parallel; defaults to the jobs setting

#                      Values below 1 are treated as 1.
#                      [env: MISE_JOBS]
#   -q, --quiet        Suppress non-error messages
#                      [env: MISE_QUIET]
#   -v, --verbose      Show extra output (use -vv for even more)
#   -y, --yes          Answer yes to all confirmation prompts
#       --raw          Connect tasks and install commands directly to the terminal

#                      Commands then run one at a time. Same as MISE_RAW=1 or the raw setting.
#       --locked       Require download URLs from the lockfile when installing

#                      Installing fails when the lockfile has no pre-resolved URL for a tool on the current platform, so
#                      mise does not call the GitHub or aqua registry APIs to find one. Same as MISE_LOCKED=1 or the
#                      locked setting.
#       --silent       Suppress all task output and mise non-error messages

# Examples:
#     List the skills of the active tools
#     $ mise skills ls

# Link the active tools' skills where an agent looks for them
# Writes one symlink per skill into DIR, named after the skill and pointing
# at the directory of the version that is active here. DIR defaults to the
# skills.dir setting under the project root: the directory of the nearest
# mise config. Unset, that is .agents/skills if it exists, then
# .claude/skills if it exists; with neither, mise creates .agents/skills
# and a .claude/skills symlink to it. Run it again after mise use changes
# a version and the links follow, or set skills.auto_sync to have mise do
# that after every install and mise use.
# mise replaces only the links it made, which point into its installs
# directory, and removes them only with --prune or the skills.prune setting.
# A real directory or a link of your own at a skill's name is left alone and
# reported.

# Usage: mise skills sync [FLAGS]

# Flags:
#       --dir <DIR>    The directory to link skills into
#   -g, --global       Link into the skills.dir directory under your home directory instead of the project's

#                      With no skills.dir set, that follows the same rule as in a project.
#       --prune        Remove links mise made for skills that are no longer active
#   -h, --help         Print help

# Global flags:
#   -C, --cd <DIR>     Run as if mise were started in DIR
#   -E, --env <ENV>    Load the mise.<ENV>.toml config files (same as MISE_ENV)

#                      Repeat the flag or separate names with commas to load several environments.
#   -j, --jobs <JOBS>  How many jobs to run in parallel; defaults to the jobs setting

#                      Values below 1 are treated as 1.
#                      [env: MISE_JOBS]
#   -q, --quiet        Suppress non-error messages
#                      [env: MISE_QUIET]
#   -v, --verbose      Show extra output (use -vv for even more)
#   -y, --yes          Answer yes to all confirmation prompts
#       --raw          Connect tasks and install commands directly to the terminal

#                      Commands then run one at a time. Same as MISE_RAW=1 or the raw setting.
#       --locked       Require download URLs from the lockfile when installing

#                      Installing fails when the lockfile has no pre-resolved URL for a tool on the current platform, so
#                      mise does not call the GitHub or aqua registry APIs to find one. Same as MISE_LOCKED=1 or the
#                      locked setting.
#       --silent       Suppress all task output and mise non-error messages

# Examples:
#     Link skills into the project's skills.dir (default .agents/skills)
#     $ mise skills sync

#     Link into .agents/skills and remove links for skills that are no longer active
#     $ mise skills sync --dir .agents/skills --prune
