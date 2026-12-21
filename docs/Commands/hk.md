# hk

## Help

```sh
hk 2.15.0
Usage: hk [FLAGS] <SUBCOMMAND>

Commands:
  agent       Generate integration snippets for coding agents
  builtins    List all available builtin linters
  check       Run the check hook [aliases: c]
  completion  Generate shell completion scripts
  config      Inspect hk's configuration [aliases: cfg]
  fix         Run the fix hook [aliases: f]
  init        Generate a new hk.pkl file for a project
  install     Set up git hooks to run hk. [aliases: i]
  mcp         Run an MCP server for coding agents over standard input/output
  migrate     Migrate from other hook managers to hk
  read        Serve hk's Pkl modules to pkl as an external module reader
  run         Run a hook [aliases: r]
  sponsors    Show the companies sponsoring hk and the jdx.dev open source tools
  `test`        Run step-defined tests
  uninstall   Remove hk hooks
  util        Utility commands for file operations
  validate    Validate the config file
  version     Print the version of hk
  help        Print this message or the help of the given subcommand(s)

Flags:
      --cd <DIRECTORY>     Run as if hk was started in this directory
      --format <FORMAT>    Select human or machine-readable execution output
                           [possible values: human, json, jsonl]
                           (default: human)
  -j, --jobs <JOBS>        Number of jobs to run in parallel
  -p, --profile <PROFILE>  Profiles to enable or disable. Prefix a profile with ! to disable it,
                            e.g. --profile slow --profile !fast
  -s, --slow               Shorthand for --profile=slow
  -v, --verbose            Enable verbose (debug) output. Pass twice for trace output
  -n, --no-progress        Disable progress output
  -q, --quiet              Suppress non-essential output (info messages, progress indicators).
                            Failed-step diagnostics are still shown
      --silent             Suppress all output except errors, including warnings
      --trace              Enable tracing spans and performance diagnostics
      --json               Output in JSON format
  -h, --help               Print help
  -V, --version            Print version
```
