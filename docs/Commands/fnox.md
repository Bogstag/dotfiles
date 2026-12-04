# fnox

## Help

```sh
fnox 1.50.0
Load secrets from encrypted files, password managers, and cloud secret stores

fnox reads `fnox.toml` from the current directory and its parents, resolves each secret through the
provider it names, and hands the values to your shell or to the command you run.

Commands by task:

 - Read and run: get, list, exec, env, export, check
 - Store and migrate: set, remove, import, sync, push, reencrypt, edit, files
 - Configure: init, provider, plugin, profiles, config-files
 - Shell and tools: activate, deactivate, completion, tui, mcp
 - Diagnose: doctor, scan
 - Cache and broker: daemon, lease, proxy

Put fnox options before the `--` that starts a child command, as in `fnox -P prod exec -- npm
start`. Everything after `--` belongs to the child command.

Usage: fnox [FLAGS] <SUBCOMMAND>

Commands:
  activate      Print shell code that loads secrets when you enter a project
  audit         Show the local access audit log
  check         Verify that the active profile's secrets resolve, without printing them [aliases: c]
  completion    Print a shell completion script
  config-files  List the config files fnox loads from the current directory
  daemon        Manage the per-user daemon that caches resolved secrets
  deactivate    Turn off shell integration in the current shell
  doctor        Print a report on config, secrets, providers, and environment [aliases: dr]
  edit          Edit the config file, or one secret, with values decrypted
  env           Print the environment fnox would give a command, as JSON
  exec          Run a command with secrets in its environment [aliases: x]
  export        Print or write resolved secrets as env, shell, JSON, YAML, or TOML [aliases: ex]
  files         Deploy files stored as secrets
  get           Print the resolved value of one secret
  import        Encrypt secrets from a dotenv, JSON, YAML, or TOML file into the config [aliases:
                im]
  init          Create a fnox.toml config file [aliases: i]
  lease         Create and manage short-lived credentials from lease backends
  list          List the secrets defined for the active profile [aliases: ls, secrets]
  mcp           Serve secrets to AI agents over the Model Context Protocol
  plugin        Manage Lua provider plugins
  profiles      List profiles and how many secrets each provides
  provider      Manage configured providers
  proxy         Inject credentials into a command's HTTPS requests through a local proxy
  push          Copy secrets into write-only stores such as GitHub Actions or Vercel
  reencrypt     Re-encrypt stored secrets with the current provider settings
  remove        Remove a secret from a config file [aliases: rm, delete]
  scan          Scan files for secrets committed in plaintext
  set           Store a secret and add it to the config [aliases: s]
  sponsors      Show the companies that sponsor fnox
  sync          Cache remote secrets locally, encrypted with a local provider
  tui           Browse secrets in an interactive terminal dashboard
  version       Print the fnox version [aliases: v]
  help          Print this message or the help of the given subcommand(s)

Flags:
  -c, --config <CONFIG>                Config file to load

                                       The bare names `fnox.toml`, `.fnox.toml`, `fnox.local.toml`,
                                       and `.fnox.local.toml` search the current directory and its
                                       parents. Any other path, such as `./fnox.toml`, loads only
                                       that file, its imports, and the global config.
                                       (default: fnox.toml)
  -P, --profile <PROFILE>              Profile to use; repeat or comma-separate to layer several

                                       Later profiles override earlier ones. Defaults to
                                       `FNOX_PROFILE`, then `default`.
  -v, --verbose                        Print debug logs to stderr
      --if-missing <IF_MISSING>        Override `if_missing` for every secret: `error`, `warn`, or
                                       `ignore`

                                       Takes precedence over `FNOX_IF_MISSING` and every
                                       `if_missing` value in the config.
      --no-color                       Disable colored output
      --no-daemon                      Resolve secrets directly instead of through the daemon
      --no-defaults                    Use only the selected profile's secrets, without top-level
                                       `[secrets]`
      --non-interactive                Never prompt or open a browser; use only cached or
                                       non-interactive auth
                                       [env: FNOX_NON_INTERACTIVE]
      --walk-up                        Write to the nearest parent config when the current directory
                                       has none

                                       Applies to `set`, `remove`, `import`, and secrets entered
                                       through `fnox mcp` or `fnox proxy`. Without it, those
                                       commands create `fnox.toml` in the current directory when it
                                       has no config file. With it, they use the nearest parent
                                       directory's config, picked by the same rules, and create
                                       `fnox.toml` here only if no parent has one. The global config
                                       is never a fallback. `--config` and `--global` take
                                       precedence.
                                       [env: FNOX_WALK_UP]
      --write-profile <WRITE_PROFILE>  Profile that write commands modify when several profiles are
                                       active

                                       Applies to `set`, `remove`, `import`, `sync`, and `provider
                                       add|remove`. Required when more than one profile is active;
                                       otherwise defaults to the active profile.
  -h, --help                           Print help
  -V, --version                        Print version

Examples:
  Create a config in the current directory:
    $ fnox init

  Store a secret (prompts for the value):
    $ fnox set DATABASE_URL

  Run a command with secrets in its environment:
    $ fnox exec -- npm start

  List the secrets in another profile:
    $ fnox -P staging list

See also:
- Quick start: https://fnox.jdx.dev/guide/quick-start
- Configuration reference: https://fnox.jdx.dev/reference/configuration
```
