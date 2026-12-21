# mq-fmt

## Help

```sh
Format mq files based on specified formatting options.

Usage: mq-fmt [OPTIONS] [FILES]...

Arguments:
  [FILES]...  Path to the mq file(s) to format.
              Pass `-` to read from stdin and write the formatted result to stdout instead of modifying files on disk

Options:
  -i, --indent-width <INDENT_WIDTH>  Number of spaces for indentation [default: 2]
  -w, --max-width <MAX_WIDTH>        Maximum line width before long `|`-chained pipelines are wrapped onto multiple lines
  -c, --check                        Check if files are formatted without modifying them
      --sort-imports                 Sort consecutive top-level imports
      --sort-functions               Sort consecutive top-level function definitions
      --sort-fields                  Sort consecutive top-level `let`/`var` statements
  -h, --help                         Print help
  -V, --version                      Print version

# Examples:

## To format all mq files in the current directory:
mq-fmt

## To check if files are formatted without modifying them:
mq-fmt --check file.mq

## To format with custom indent width:
mq-fmt --indent-width 4 file.mq

## To wrap long pipelines at a maximum line width:
mq-fmt --max-width 80 file.mq
```
