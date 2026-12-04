# dagu

## Help

```sh
Dagu is a compact, portable workflow engine.

It provides a declarative model for orchestrating command execution across
diverse environments, including shell scripts, Python commands, containerized
operations, or remote commands.

Usage:
  dagu [command]

Available Commands:
  backfill        Run a scheduled DAG for past schedule slots
  browser         Work sites in browser sessions and manage state kept by browser steps
  calendar        Check business calendars and preview the runs they allow
  cleanup         Remove old DAG run history (deprecated: use 'rm --history')
  completion      Generate the autocompletion script for the specified shell
  computer        Check the desktop, read its elements, and manage state kept by computer steps
  config          Display the resolved configuration paths
  context         Manage CLI contexts for local and remote Dagu servers
  coordinator     Start the coordinator gRPC server for distributed task execution
  dequeue         Dequeue a DAG-run from the specified queue
  dry             Simulate a DAG-run without executing actual commands
  enqueue         Enqueue a DAG-run to the queue.
  example         Show example DAG definitions
  exec            Execute a one-off command as a DAG run
  help            Help about any command
  history         Display DAG run history
  human-task      Manage human tasks
  license         Manage Dagu license
  ls              List DAG definitions
  nodes           List, show, add, remove, forget, test, import, and export nodes
  peer            Prepare peer transport settings
  profile         Manage runtime profiles
  prune-artifacts Remove artifact directories no surviving DAG run points to
  ps              List running DAG processes
  restart         Restart a running DAG-run with a new ID
  retry           Retry a previously executed DAG-run with the same run ID
  rm              Remove DAG run history and/or DAG definition
  scheduler       Start the scheduler for automated DAG-run execution
  schema          Display schema documentation for DAG, config, calendar, or test files
  secret          Read secrets from the secret registry
  server          Start the web UI server for DAG management
  start           Execute a DAG from a DAG definition
  start-all       Launch web UI server, scheduler, and optionally coordinator in a single process
  status          Display the current status of a DAG-run
  stop            Stop active or waiting DAG-runs, or cancel pending auto-retry by run ID
  sync            Git sync operations
  test            Run the test cases of DAGs with their step actions mocked
  upgrade         Upgrade dagu to the latest version
  validate        Validate DAG specifications
  version         Display the Dagu version information
  worker          Start a worker that polls the coordinator for tasks
  xlsx            Inspect and read .xlsx workbooks without a run

Flags:
      --context string   Context name to use for command execution (default: current context or local)
  -h, --help             help for dagu

Use "dagu [command] --help" for more information about a command.
```
