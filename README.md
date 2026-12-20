# Dotfiles

Personal dotfiles for Omarchy, managed using [chezmoi](https://www.chezmoi.io/).
The repository is public and must never contain secrets or local account data.
Bitwarden Secrets Manager is the intended storage location should future templates require secrets or SSH keys.
The GitHub email address used by the templates is defined in `.chezmoidata.toml` under `github.noreply_email`.

## Installation on Omarchy

```sh
# Install chezmoi
omarchy pkg add chezmoi

# Fetch the repository, apply the configuration, and install managed applications
chezmoi init --apply Bogstag
```

## Managing Secrets

I use the following methods to manage secrets:

- [Bitwarden CLI](https://www.chezmoi.io/user-guide/password-managers/bitwarden/)
- [Bitwarden SSH Agent](https://bitwarden.com/help/ssh-agent/)
- [Bitwarden Secrets CLI](https://www.chezmoi.io/user-guide/password-managers/bitwarden/#bitwarden-cli)
- [GitHub CLI](https://cli.github.com/manual/gh)

### Bitwarden Secrets Manager (BWS)

Store the Bitwarden Secrets Manager `BWS_TOKEN` using `secret-tool`:

```sh
secret-tool store --label="Bitwarden Secrets Token" "BWS_ACCESS" "TOKEN"
# Paste the TOKEN when prompted. Then, export the variable as appropriate.
``` BWS_ACCESS_TOKEN="$(secret-tool lookup "BWS_ACCESS" "TOKEN")"
export BWS_ACCESS_TOKEN=
```

Retrieve the secrets as follows:

```toml
# ID can be found in BWS, or use the `bws` CLI
{{ (bitwardenSecrets "0c12859e-ac06-43fd-bec3-b4ce0126fb07" .bws_access_token).value }}
```

### GitHub CLI (gh)

Configure the GitHub CLI if the machine also needs to be able to push changes:

```sh
gh auth login
gh auth status
```

### Bitwarden SSH Agent and GitHub Signing

The SSH agent must be enabled in the Bitwarden Desktop app.
The `~/.ssh/config` template connects GitHub to the local socket `~/.bitwarden-ssh-agent.sock`.
Bitwarden will request authorization to approve the signing.

## Daily use of chezmoi

View managed changes:

```sh
# Check for differences
chezmoi diff
# Everything looks good; apply the changes
chezmoi apply
```

Add a new file:

```sh
chezmoi add ~/.config/program/config.yoml
chezmoi add ~/.config/program/config.yoml --exact
```

Sync a file—edited directly in the home directory—back to chezmoi:

```sh
chezmoi re-add ~/.config/program/config
```

Edit a managed file via chezmoi:

```sh
chezmoi edit ~/.config/program/config
chezmoi diff
chezmoi apply
```

Fetch the latest version from GitHub and apply it:

```sh
chezmoi update
```

Open a shell in the repository's local working copy:

```sh
chezmoi cd
```

Always check `chezmoi diff` and `git diff --cached` before committing.

## Documentation

Use Node.js 26 and npm.
Install the locked dependencies and build the site from the repository root:

```sh
npm ci
npm run build
```

The build writes to `.vitepress/dist`.
Use `npm run dev` for development or `npm run preview` to preview a build.
Run `npm run check` for formatting, lint and type checks, or `npm run ci` to also lint Markdown and build the site.

Vite+ is a local development dependency.
Use `npm run vp -- <command>` for its CLI.
Neither a global Vite+ installation nor mise is required.

The build workflow updates the `gh-pages` branch after a successful CI build from `main`.
Review the generated branch, then manually trigger **Publish docs** using the full commit SHA of the reviewed branch.
GitHub Pages should be configured to use **GitHub Actions** as its source.

## Reinstalling the applications

The bootstrap script is a `run_once` script, meaning it runs automatically only once per computer.
Modifying the script will not cause it to run again.
It can be executed manually from the terminal, and it is safe to run multiple times:

```sh
bash "$(chezmoi source-path)/run_once_after_10-install-applications.sh"
```

Afterward, Tailscale must be activated and authorized—once per computer:

```sh
omarchy install service tailscale
```

This command starts the service, enables Taildrop, and adds Tailscale to the panel.
Tailscale’s machine identity and authentication are local and are not stored in the dotfiles.
Kommandot startar tjänsten, aktiverar Taildropoch lägger till Tailscale i panelen.
Tailscales maskinidentitet och autentisering är lokala och sparas inte i dotfiles.

## chezmoi

<details>
<summary>Symlinks</summary>
Creating these hasn't actually been that difficult,
but—despite the good documentation—there’s always been some little detail to keep in mind.
Here are some notes for myself on how to approach setting them up.

In this example, I’ll create a symlink for VS Code keybindings:

```sh
# Copy the file you want to symlink into your dotfiles directory
cp $(chezmoi target-path)/.config/Code/User/keybindings.json  $(chezmoi source-path)/dot_config/private_Code/User/keybindings.json

# Add the file to .chezmoiignore (use the path relative to your home directory, not the dotfiles directory)
echo .config/Code/User/keybindings.json >> $(chezmoi source-path)/.chezmoiignore

# Create the symlink template
echo -n "{{ .chezmoi.sourceDir }}/dot_config/private_Code/User/keybindings.json" > $(chezmoi source-path)/dot_config/private_Code/User/symlink_keybindings.json.tmpl
```

</details>

### mise-en-place Tasks

<details>
<summary>Tasks docs</summary>
<!-- mise-tasks -->
## `Docs:UpdatePluginsExternalMarkdown`

- **Usage:** `Docs:UpdatePluginsExternalMarkdown`

Re add external plugins md files

## `Docs:UpdateYaziExternalMarkdown`

- **Usage:** `Docs:UpdateYaziExternalMarkdown`

Re add yazi external plugins md files

## `Fix-All`

- **Usage:** `Fix-All`

Fix changed files and stage them if ok

## `Get All Files Ext In Workspace`

- **Usage:** `Get All Files Ext In Workspace`

## `HK-Check`

- **Usage:** `HK-Check`

Check changed files and stage them if ok

## `HK-Fix`

- **Usage:** `HK-Fix`

Check changed files and stage them if ok

## `Mise:SyncSkills`

- **Usage:** `Mise:SyncSkills`

Add or update skills in repo

## `Mise:Upgrade`

- **Usage:** `Mise:Upgrade`

## `Plan Fix-All`

- **Usage:** `Plan Fix-All`

Generate plan for Fix-Stage-unstaged task

## `Plan HK-Check`

- **Usage:** `Plan HK-Check`

Generate plan for Check-Stage-unstaged task

## `Plan HK-Fix`

- **Usage:** `Plan HK-Fix`

Generate plan for Check-Stage-unstaged task

## `Render:TasksDoc`

- **Usage:** `Render:TasksDoc`

Generate tasks documentation

## `Ryl:UpdateSchema`

- **Usage:** `Ryl:UpdateSchema`

## `format:gotmpl:write`

- **Usage:** `format:gotmpl:write`

Format go templates

## `pre-commit`

- **Usage:** `pre-commit`

<!-- /mise-tasks -->
</details>
