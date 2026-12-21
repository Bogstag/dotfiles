# misecompsync

## Help

```sh
Sync shell completions for tools managed by mise

Usage: misecompsync [OPTIONS] [TOOL]... [COMMAND]

Commands:
  list        List all tools in the registry
  dir         Show completions output directory
  clean       Remove completions for tools no longer installed or switched off in your registry.
              Use caution with --global/--local/--current — may remove for tools not in scope
  completion  Print shell completions for misecompsync itself to stdout
  help        Print this message or the help of the given subcommand(s)

Arguments:
  [TOOL]...  Specific tool(s) to sync (default: all installed)

Options:
  -s, --shell <SHELL>  Only sync completions for specific shell(s)
  -g, --global         Only tools in global mise config files (passes through to `mise ls --global`)
  -l, --local          Only tools in local mise config files (passes through to `mise ls --local`)
  -c, --current        Only tools in current mise config files (passes through to `mise ls --current`)
      --new-only       Only sync completions for newly installed/updated tools (reads MISE_INSTALLED_TOOLS env var)
  -q, --quiet          Hide progress output from sync and clean; warnings and errors still go to stderr
  -h, --help           Print help
  -V, --version        Print version
```
