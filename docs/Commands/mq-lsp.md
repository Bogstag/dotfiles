# mq-lsp

## Help

```sh
Language Server Protocol implementation for mq query language

Usage: mq-lsp [OPTIONS]

Options:
  -M, --module-path <MODULE_PATHS>   Search modules from the directory
  -T, --enable-type-checking         Enable type checking for mq queries
      --strict-array                 Strict array type checking: if enabled, arrays must have consistent types for all elements
      --input-type <TYPE>            Type of the input document `.`,
                                        e.g. `h1 | h2`, `code` or `markdown - code` (requires `--enable-type-checking`)
      --tuple                        Enable tuple typing for heterogeneous arrays (e.g., [1, "hello"] → (number, string))
  -L, --enable-lint                  Enable mq-lint diagnostics (style, correctness, complexity, selector, module rules)
      --disable-lint-rule <RULE_ID>  Disable a specific lint rule by ID (repeatable)
  -h, --help                         Print help
  -V, --version                      Print version
```
