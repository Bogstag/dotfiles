# mq-check

## Help

```sh
Type check mq programs

Usage: mq-check [OPTIONS] [FILES]...

Arguments:
  [FILES]...
          Paths to .mq files to type check (reads from stdin if omitted)

Options:
      --show-types
          Display inferred types for all symbols

      --strict-array
          Enforce homogeneous arrays (reject mixed-type arrays like [1, "hello"])

      --no-exhaustive-patterns
          Disable exhaustiveness checking for pattern match expressions

      --strict
          Report errors the checker is not sure about as errors

      --show-uncertain
          Show errors the checker is not sure about as warnings

      --input-type <TYPE>
          Type of the input document `.`, e.g. `h1 | h2`, `code` or `markdown - code` (default: unknown)

      --format <FORMAT>
          Diagnostic output format: `text` (human-readable), `json` (a single JSON array of diagnostics),
          `markdown` (a Markdown table, for PR descriptions or comments), or
          `sarif` (SARIF 2.1.0 JSON, for GitHub code scanning and other SARIF consumers)

          Possible values:
          - text:     Human-readable colored report (default)
          - json:     A single JSON array of diagnostics across every checked file
          - markdown: GitHub-flavored Markdown table, suitable for a PR description or comment
          - sarif:    SARIF 2.1.0 JSON, for GitHub code scanning and other SARIF consumers

          [default: text]

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version
```
