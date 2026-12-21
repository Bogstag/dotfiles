# mq-lint

## Help

```sh
Lint mq programs

Usage: mq-lint [OPTIONS] [FILES]...

Arguments:
  [FILES]...
          Paths to .mq files to lint (reads from stdin if omitted)

Options:
      --disable <RULE_ID>
          Disable a rule by ID (repeatable)

      --min-severity <MIN_SEVERITY>
          Only report diagnostics at or above this severity (style, perf, warn, error)

          [default: style]

      --list-rules
          Print all available rule IDs and their default severity, then exit

      --fix
          Rewrite files in place, applying every diagnostic with a machine-applicable fix
          (reads stdin if no files are given, writing the fixed code to stdout)

      --format <FORMAT>
          Diagnostic output format: `text` (human-readable), `json` (a single JSON array of diagnostics),
          `markdown` (a Markdown table, for PR descriptions or comments),
          `sarif` (SARIF 2.1.0 JSON, for GitHub code scanning and other SARIF consumers), or
          `github` (GitHub Actions `::error`/`::warning`/`::notice` workflow-command annotations)

          Possible values:
          - text:     Credo-style human-readable report (default)
          - json:     A single JSON array of diagnostics across every linted file
          - markdown: GitHub-flavored Markdown table, suitable for a PR description or comment
          - sarif:    SARIF 2.1.0 JSON
          - github:   GitHub Actions workflow-command annotations

          [default: text]

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version
```
