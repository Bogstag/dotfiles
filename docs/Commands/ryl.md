# ryl

## Help

```sh
Fast YAML linter and formatter

Usage: ryl [OPTIONS] [PATH_OR_FILE]...
       ryl <COMMAND>

Commands:
  check   Lint YAML inputs (the explicit form of bare `ryl <paths>`)
  format  Format YAML inputs in place
  init    Write a starter .ryl.toml in the current directory
  server  Run the language server (LSP) over stdio for editor integration
  help    Print this message or the help of the given subcommand(s)

Arguments:
  [PATH_OR_FILE]...  One or more paths: files and/or directories, or `-` to read from stdin

Options:
      --schema-allow-origin <ORIGIN>  Grant an exact HTTPS origin for schema retrieval; repeatable
      --offline                       Use cached schemas without DNS or HTTP
      --no-progress                   Suppress schema download progress
      --stdin-filename <FILE>         Filename used for diagnostics, config discovery, and yaml-files matching when reading stdin
  -c, --config-file <FILE>            Path to configuration file (TOML, or deprecated yamllint YAML)
  -d, --config-data <DATA>            Inline configuration data (TOML, or deprecated yamllint YAML)
      --disable <RULES>               Disable lint rules (comma-separated IDs, or ALL); for format, only suppress conflict warnings
      --exclude <GLOBS>               Replace config exclusions with comma-separated gitignore-style globs, relative to cwd
      --no-cache                      Disable reads and writes for both the file result cache and the schema cache
      --cache-dir <PATH>              Directory for the on-disk result cache
  -f, --output-format <FORMAT>        Output format (auto, standard, colored, github, parsable, junit, gitlab). Repeatable: each `--output-format` may be followed by an `--output-file` to send that format to a file, so console and report artifacts can be produced together [alias: --format] [possible values: auto, standard, colored, github, parsable, junit, gitlab]
  -o, --output-file <FILE>            Destination for the preceding `--output-format` (a path, or `-` for stdout). Repeatable; each binds to the most recent `--output-format`. Default stream otherwise: stderr for the console formats, stdout for junit/gitlab
      --fix                           Apply safe fixes in place before reporting remaining diagnostics
      --diff                          Print a unified diff of the safe fixes to stdout instead of writing them; never modifies files and exits 1 if any file would change
      --unsafe-fixes                  Include fixes that may change a value's meaning; overrides `unsafe-fixes`
      --no-unsafe-fixes               Leave out unsafe fixes and their hint, overriding `unsafe-fixes`
      --list-files                    List the files that would be linted (one per line), then exit
  -s, --strict                        Return exit code 2 when only lint warnings (no errors) are found
      --no-strict                     Allow warning-only runs to succeed, overriding `lint.strict`
      --no-warnings                   Suppress lint, configuration, and deprecation warnings
      --markdown                      Lint inputs as Markdown (embedded YAML front matter and fenced yaml/yml blocks) using default globs, without configuring `[files].markdown`
      --enable <RULES>                Lint with exactly these rules (comma-separated ids, or ALL), replacing the config's selection; works without a config file
      --print-toml-config-schema      Print the JSON Schema for ryl TOML config and exit
      --print-yaml-config-schema      Print the JSON Schema for yamllint-compatible YAML config and exit (deprecated)
      --migrate-configs               Import linter/formatter configs into .ryl.toml and move deprecated ryl TOML keys
      --migrate-user-config           Convert legacy user-global config into ryl.toml or move deprecated TOML keys
      --migrate-directives            Preview source suppression comment conversion; --migrate-write applies edits
      --generate-completions <SHELL>  Print a shell completion script for SHELL and exit [possible values: bash, elvish, fish, powershell, zsh]
      --migrate-from <FROM>           Select a source tool; formatter config imports keep colocated yamllint settings [possible values: yamllint, prettier, yamlfmt, dprint, yamlfix]
      --migrate-root <PATH>           Directory or file to migrate (default: .)
      --migrate-write                 Apply config and source-comment changes (otherwise preview only)
      --migrate-stdout                Print generated TOML to stdout during migration
      --migrate-rename-old <SUFFIX>   Rename source YAML configs or back up rewritten TOML by appending this suffix
      --migrate-delete-old            Delete source YAML configs after migration; rewritten TOML is kept
  -h, --help                          Print help
  -V, --version                       Print version
```
