# mq-test

## Help

````sh
Test runner for mq: auto-discovers test_ functions and runs them

Usage: mq-test [OPTIONS] [FILES]...

Arguments:
  [FILES]...
          Path(s) to mq test files or directories (searched for **/*.mq).
          Defaults to **/*.mq in the current directory when omitted

Options:
  -L, --directory <MODULE_DIRECTORIES>
          Search modules from the directory. Repeatable

      --coverage
          Collect and report line coverage of the `include`d/imported modules exercised while running the tests.
          Coverage of the test files' own lines is not tracked

      --coverage-format <COVERAGE_FORMAT>
          Report format used when `--coverage` is enabled

          Possible values:
          - text:      Human-readable summary printed to the terminal
          - lcov:      suitable for `genhtml` or CI coverage integrations
          - html:      Self-contained HTML report
          - json:      Machine-readable JSON report
          - markdown:  Markdown report, suitable for pasting into a PR description or GitHub summary
          - cobertura: suitable for Jenkins/GitLab CI coverage integrations

          [default: text]

      --coverage-output <COVERAGE_OUTPUT>
          Write the coverage report to a file instead of stdout

      --open
          Open the written coverage report in the OS default application. Requires `--coverage-output`

  -k, --filter <FILTER>
          Only run tests whose name contains this substring (case-insensitive)

      --tag <TAGS>
          Only run tests tagged (via `# @tags(...)`) with this tag.
          Repeatable; a test runs if it has at least one of the given tags

  -P, --parallel-threshold <PARALLEL_THRESHOLD>
          Number of test files to process before switching to parallel processing. Omit to always run files sequentially

      --update-snapshots
          Write the current output of every `assert_snapshot(name, actual)` call as its new golden snapshot,
          instead of comparing against the existing one

      --list
          Discover and report tests (honoring --filter/--tag) without running them

      --format <FORMAT>
          Output format for both --list and a normal test run

          Possible values:
          - text: Human-readable text, suitable for a terminal
          - json: Machine-readable JSON, suitable for editor/CI integrations

          [default: text]

      --doc
          Run the `# => expected` examples in the given `.md`
          (```mq blocks) and `.mq` (fenced blocks in comments) files instead of test functions.
          Local modules resolve only with -L

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version

# Examples:

## Run all tests in a specific file:
mq-test tests.mq

## Run tests across multiple files:
mq-test tests.mq other_tests.mq

## Run all *.mq files under a directory:
mq-test tests/

## Discover and run all *.mq files in the current directory:
mq-test

## Resolve `include`/`import` from an extra module directory:
mq-test -L vendor/mqmq tests.mq

## Run with a line-coverage report:
mq-test --coverage

## Write an lcov tracefile for CI:
mq-test --coverage --coverage-format lcov --coverage-output lcov.info

## Write an HTML coverage report (green/red per-line highlighting):
mq-test --coverage --coverage-format html --coverage-output coverage.html

## Write a Markdown coverage report:
mq-test --coverage --coverage-format markdown --coverage-output coverage.md

## Write an HTML coverage report and open it in the browser:
mq-test --coverage --coverage-format html --coverage-output coverage.html --open

## Only run tests whose name contains "parse":
mq-test --filter parse

## Only run tests tagged "smoke" (see `# @tags(...)` in test files):
mq-test --tag smoke

## Run test files in parallel once more than 4 files are discovered:
mq-test --parallel-threshold 4

## Accept the current output of every assert_snapshot(...) call as the new golden snapshot:
mq-test --update-snapshots

## List discovered tests without running them:
mq-test --list

## List discovered tests as JSON, e.g. for an editor integration:
mq-test --list --format json

## Run tests and print per-test results as JSON instead of a Markdown report:
mq-test --format json
````
