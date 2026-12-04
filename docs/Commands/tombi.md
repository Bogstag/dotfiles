# tombi

## Help

```sh
                          Tombi : TOML Toolkit

Usage: tombi [OPTIONS] <COMMAND>

Commands:
  format      Format TOML files
  lint        Lint TOML files
  lsp         Run TOML Language Server
  cache       Manage the cache
  completion  Generate shell completion

Options:
  -v, --verbose...
          Change the logging level

          -v: DEBUG

          -vv: TRACE

          [default: INFO]

  -q, --quiet...
          Lower the logging level and omit the summary

          -q: WARN

          -qq: ERROR

          The exit code of `format` and `lint` is not affected.

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version
```
