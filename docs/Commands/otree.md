# otree

## Help

```sh
Usage: otree [OPTIONS] [PATH]

Arguments:
  [PATH]
          The file to read data. If this is empty, read from stdin

Options:
      --config <CONFIG>
          The config file to use. Default will try to read `~/.config/otree.toml`

  -t, --content-type <CONTENT_TYPE>
          The data content type. This can be automatically inferred by file extension or content format

          Possible values:
          - json
          - yaml
          - toml
          - xml
          - hcl:   See: <https://github.com/hashicorp/hcl>
          - jsonl: Useful for some logs file: <https://jsonlines.org/>

  -o, --to <TO>
          Convert data to another content type and print to stdout

          Possible values:
          - json
          - yaml
          - toml
          - xml
          - hcl:   See: <https://github.com/hashicorp/hcl>
          - jsonl: Useful for some logs file: <https://jsonlines.org/>

      --disable-header
          Don't show the header

      --disable-footer
          Don't show the footer

      --disable-filter
          Disable the filter

      --tree-disable-selected-highlight
          Disable highlight the selected item in tree

      --tree-selected-symbol <TREE_SELECTED_SYMBOL>
          The symbol to indicate the selected item in tree

      --tree-format <TREE_FORMAT>
          A jinja template rendered against each object node and appended to its description.

      --filter-ignore-case
          Ignore case when filtering

      --filter-exclude-mode
          Hide items that do not match the filter

  -f, --header-format <HEADER_FORMAT>
          The header format

  -V, --vertical
          Use vertical layout

  -H, --horizontal
          Use horizontal layout

  -s, --size <SIZE>
          The tree widget size (percent), should be in range [10, 80]

      --disable-highlight
          Disable syntax highlighting in data block

  -w, --wrap
          Enable wrap mode in data block

      --show-config
          Print loaded config

      --ignore-config
          Force to use the default config

      --build-info
          Print build info

      --max-data-size <MAX_DATA_SIZE>
          Limit data size to read. In MiB

  -R, --live-reload
          Watch file changes, reload tui if updates

      --debug <DEBUG>
          Write debug logs into this file. The file will be created if not exists

  -v, --version
          Print version

  -h, --help
          Print help (see a summary with '-h')
```
