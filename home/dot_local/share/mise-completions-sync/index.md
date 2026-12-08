# mise-completions-sync

Automatically sync shell completions for tools managed by mise. aka misecompsync

Source: <https://mise-completions.alltuner.com/>

## Registry

The supported tool list is built into the binary, but you can extend it.

The registry (`${XDG_DATA_HOME:-$HOME/.local/share}/mise-completions-sync/registry.toml`) maps each tool to the command that prints its completion script.

It is laid on top of the built-in registry. Entries are merged with the built-in ones rather than replacing them.

## Usage

```bash
# Sync completions for all installed tools (all shells)
# Adds a lot we dont want.
⚠️ misecompsync

# Sync only for specific shell
misecompsync --shell bash
misecompsync --shell powershell

# List tools with completion support
# Note that this command lists all tools, builtin and our registry combined.
misecompsync list

# Clean up completions for uninstalled or switched-off tools
misecompsync clean
```

### Additional Flags

By default, completions are synced for every installed tool. You can narrow the set with the following scope flags that `mise ls` accepts — they're passed straight through:

- Scope flags
    - `--global` or `-g`, cant run with local
    - `--local` or `-l`, cant run with global
    - `--current` or `-c`
- ⚠️ Dont run `--global clean` will remove completions for tools _not_ in the global config.
- `--new-only` Sync new tools.

## Updating

### mise

```bash
mise upgrade github:alltuner/mise-completions-sync
```

Or if we pin it:

```bash
mise use -g github:alltuner/mise-completions-sync@0.5.1
```

## Shell Setup

Add the completions directory to your shell configuration.

### Bash

Add to ~/.bashrc:

```sh
for f in ${XDG_DATA_HOME:-$HOME/.local/share}/mise-completions/bash/*; do
  [[ -f "$f" ]] && source "$f"
done
```

### Custom Output Dirs

I have only set MISE_COMPLETIONS_SYNC_BASH_DIR to default path.

```shell
# Override default base output directory
export MISE_COMPLETIONS_SYNC_HOME="$XDG_DATA_HOME/custom-vendor-completions"

# Bash completions to standard bash location
export MISE_COMPLETIONS_SYNC_BASH_DIR="$XDG_DATA_HOME/bash-completion/completions"
```
