# hunk

## Help

```sh
Usage: hunk <command> [options]

Desktop-inspired terminal diff viewer for agent-authored changesets.

Commands:
  hunk open [path]                       view a file or browse a directory
  hunk diff [target] [-- <pathspec...>]   review working tree changes or compare against a target
  hunk diff <from> <to>                   compare two revisions
  hunk diff --staged [-- <pathspec...>]   review staged changes
  hunk diff --files <left> <right>        compare two concrete files
  hunk show [target] [-- <pathspec...>]   review the last commit or a given target
  hunk status [--static | --json]          inspect this workspace and sibling worktrees
  hunk log [target] [-- <pathspec...>]    browse repository history
  hunk gh <pr|commit|compare>             review changes hosted on GitHub
  hunk stash show [ref]                   review a stash entry (git only)
  hunk patch [file]                       review a patch file or stdin
  hunk pager                              general Git pager wrapper with diff detection
  hunk difftool <left> <right> [path]     review Git difftool file pairs
  hunk session <subcommand>               inspect or control a live Hunk session
  hunk markup render (<file> | -)         preview experimental STML note markup
  hunk markup guide                       print the experimental STML authoring guide
  hunk skill show [name]                  print a bundled Hunk skill
  hunk skill path [name]                  print a bundled Hunk skill path
  hunk extension <subcommand>             install and manage shared extensions
  hunk update [version]                   update Hunk with the package manager that installed it
  hunk feedback [message...]              send feedback to the Hunk team, after confirming it
  hunk completion <bash|zsh>              print a shell completion script
  hunk daemon serve                       run the local Hunk session daemon
  hunk daemon status                      report the daemon's build and attached windows
  hunk daemon restart                     replace the daemon with one from this build

Global options:
  -h, --help                              show help
  -v, --version                           show version
  --experimental                          enable experimental review features (currently STML)

Common review options:
  --mode <mode>                           layout mode: auto, split, unified
  --watch                                 auto-reload when the current diff input changes
  --agent-context <path>                  JSON sidecar with agent rationale
  --pager                                 use pager-style chrome
  --line-numbers / --no-line-numbers      show or hide line numbers
  -x, --tab-width <columns>                tab stop width: 1-16 (default: 4)
  --file-gap <rows>                       file separator rows, including ─: 0-8 (default: 1)
  --hunk-gap <rows>                       blank rows before later hunks: 0-8 (default: 0)
  --wrap / --no-wrap                      wrap or truncate long diff lines
  --hunk-headers / --no-hunk-headers      show or hide hunk metadata rows
  --sidebar / --no-sidebar                show or hide files pane by default
  --agent-notes / --no-agent-notes        show or hide agent notes by default
  --transparent-bg / --no-transparent-bg  let terminal background show through Hunk surfaces
  --theme <theme>                         named theme override
  --extension <path>                      load an extension entry file or directory (repeatable)
  --no-extensions                         disable user extensions for this run
  --disable-extension <id>                disable one extension for this run (repeatable)
  --enable-extension <id>                 re-enable one extension for this run (repeatable)

Git diff options:
  --staged, --cached                      review staged changes
  --exclude-untracked                     hide untracked files in working tree reviews

Notes:
  Run `hunk <command> --help` for command-specific syntax and options.
  "target" refers to a generic set of changes; it can be a ref (git) or revset (jj)
```
