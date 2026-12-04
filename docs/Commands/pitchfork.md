# pitchfork

## Help

```sh
pitchfork 2.37.0
Daemons with DX

Usage: pitchfork <SUBCOMMAND>

Commands:
  activate    Activate pitchfork in your shell session
  boot        Enable or disable boot start
  clean       Removes stopped/failed daemons from `pitchfork list` [aliases: c]
  completion  Generate shell completions
  config      Attach externally generated configuration to a project.
  daemons     List configured daemons from all merged config files. [aliases: daemon]
  disable     Prevent a daemon from restarting [aliases: d]
  enable      Allow a daemon to start [aliases: e]
  list        List all daemons [aliases: ls]
  logs        Displays logs for daemon(s) [aliases: l]
  mcp         Runs a Model Context Protocol (MCP) server over stdin/stdout
  project     Project session management for IDE and workspace integrations.
  proxy       Manage the pitchfork reverse proxy
  restart     Restarts a daemon (stops then starts it)
  run         Runs a one-off daemon [aliases: r]
  settings    View and modify pitchfork settings [aliases: setting]
  sponsors    Show the companies sponsoring pitchfork and the jdx.dev open source tools
  start       Starts a daemon from a pitchfork.toml file [aliases: s]
  status      Display the status of a daemon [aliases: stat]
  stop        Sends a stop signal to a daemon [aliases: kill]
  supervisor  Start, stop, and check the status of the pitchfork supervisor daemon [aliases: sup]
  tui         Launch the interactive TUI dashboard
  wait        Wait for daemons to stop, tailing the logs along the way [aliases: w]
  help        Print this message or the help of the given subcommand(s)

Flags:
  -h, --help     Print help
  -V, --version  Print version
```
