# Mise

## Tasks

Is located in [Tasks folder](tasks/)

## Hooks

### PreInstal and PostInstall

postinstall hooks receive `$MISE_INSTALLED_TOOLS`

Example:

```json
[
  {
    "name": "node",
    "version": "24.4.1",
    "requested_version": "24",
    "backend": "core:node",
    "install_path": "/home/user/.local/share/mise/installs/node/24.4.1"
  }
]
```

### PreUninstall and PostUninstall

`pre-uninstall` and `post-uninstall` run when mise removes installed versions.

- mise uninstall
- mise prune
- mise unuse

hooks receive `$MISE_UNINSTALLED_TOOLS` with content below.

```json
 [
  {
    "name": "dagu",
    "version": "2.28.1",
    "backend": "packslip:dagucloud/dagu",
    // Dont forget that install_path no longer exists when postuninstall runs.
    "install_path": "/home/bogge/.local/share/mise/installs/dagu/2.28.1"
  }
]
```

## Commands

Dont forget this commands

- [mise backends switch](https://mise.jdx.dev/cli/backends/switch.html#mise-backends-switch)
  - -g --global
  - -n --dry-run
  - \[TOOL@VERSION\]… — Tools to switch

- [mise ls](https://mise.jdx.dev/cli/ls.html#mise-ls)
  - --grouped — List tools in a separate section for each backend
  - -i --installed — Only show installed versions
