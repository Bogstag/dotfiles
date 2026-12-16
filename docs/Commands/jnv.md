# jnv

## Help

```sh
JSON navigator and interactive filter leveraging jq

Usage: jnv [OPTIONS] [INPUT]

Examples:
- Read from a file:
        jnv data.json

- Read from standard input:
        cat data.json | jnv

Arguments:
  [INPUT]
          Optional path to a JSON file. If not provided or if "-" is specified, reads from standard input

Options:
  -c, --config <CONFIG_FILE>
          Path to the configuration file.

      --default-filter <DEFAULT_FILTER>

                  Sets the default jq filter to apply to the input data.
                  The filter is applied when the interface is first loaded.


      --write-to-stdout
          Write the current JSON result to stdout when exiting

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version
```
