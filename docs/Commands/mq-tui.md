# mq-tui

## Help

```sh
TUI for mq, a jq-like Markdown processing tool

Usage: mq-tui [OPTIONS] [FILE]...

Arguments:
  [FILE]...  Paths to the Markdown files to open (each opens as a tab)

Options:
  -w, --watch          Watch opened files and reload automatically when they change on disk
      --theme <THEME>  Color theme (overrides config.toml for this run) [possible values: dark, light]
      --no-hints       Hide the persistent key-hint bar (overrides config.toml for this run)
  -h, --help           Print help
  -V, --version        Print version

Examples:


    Open a Markdown file:

    $ mq_tui README.md


    Open multiple Markdown files as tabs:

    $ mq_tui README.md CHANGELOG.md


    Watch a file and reload automatically when it changes:

    $ mq_tui --watch README.md


    Read from stdin:

    $ cat README.md | mq_tui


    Use with mq CLI:

    $ mq tui file.md
```
