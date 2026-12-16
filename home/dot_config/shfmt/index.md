# shfmt

The formatter of shells.

[mvdan/sh](https://github.com/mvdan/sh)

## editorconfig

It gets its config thru editorconfigs.

This are the rules:

1. We dont talk about the rules.
1. If any parser or printer flags are given to the tool, no EditorConfig formatting options will be used.
1. If any EditorConfig files are found, they will be used to apply formatting options.
1. A fallback EditorConfig file at $XDG_CONFIG_HOME/shfmt/editorconfig, even past root = true.

That is why this editorconfig is just filled with configs for shfmt.

## Options

All you need to know.

### Common

```sh

-ln
--language-dialect bash
  Language dialect (bash/posix/mksh/bats/zsh, default auto).
  When set to auto, the language is detected from the input filename, if the shell extension are .mksh or a shell config
  file like .bashrc or .zshrc. Otherwise, if the input begins with a shell shebang like #!/bin/sh, that's used instead.
  If neither come up with a result, bash is used as a fallback.

-s
--simplify
  Simplify the code.

--apply-ignore
  Always apply EditorConfig ignore rules.
  When formatting files directly, ignore rules are skipped without this flag.
  Should be useful to any tools or editors which format stdin or a single file.
  When printing results to stdout, an ignored file results in no output at all.

-i
--indent 4
  Indent: 4 for number of spaces.

-sr
--space-redirects
  Redirect operators will be followed by a space.

-ci
--case-indent
  Switch cases will be indented.

```

### Check

```sh
-l[=0]
--list[=0]
  Error with a list of files whose formatting differs from shfmt,
  paths are separated by a newline or a null character if -l=0

```

### Fix

```sh
-w
--write
  Write result to file instead of stdout.
```

### Diff

```sh
-d
--diff
  Error with a diff when the formatting differs.
  The diff uses color when the output is a terminal.
```
