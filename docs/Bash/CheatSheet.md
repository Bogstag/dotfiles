# Cheat Sheet

## Parameter expansion

| Bash                     | What                                                                                |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `${var:-word}`           | Use word if var is unset or empty (does not assign)                                 |
| `${var-word}`            | Use `word` if `var` is unset (empty is kept)                                        |
| `${var:=word}`           | If `var` is unset or empty, assign `word` to it and use that                        |
| `${var=word}`            | If `var` is unset, assign `word` to it                                              |
| `${var:+word}`           | Use `word` if `var` is set and non-empty, otherwise nothing                         |
| `${var+word}`            | Use `word` if `var` is set, otherwise nothing                                       |
| `${var:?word}`           | Exit with error "word" if `var` is unset or empty                                   |
| `${var?word}`            | Exit with error "word" if `var` is unset                                            |
| `${var#pattern}`         | Remove the shortest prefix of `var` matching `pattern`                              |
| `${var##pattern}`        | Remove the longest prefix of `var` matching `pattern`                               |
| `${var%pattern}`         | Remove the shortest suffix of `var` matching `pattern` (e.g. strip an extension)    |
| `${var%%pattern}`        | Remove the longest suffix of `var` matching `pattern`                               |
| `${var/pattern/string}`  | Replace the first match of `pattern` in `var` with `string`                         |
| `${var//pattern/string}` | Replace every match of `pattern` in `var` with `string`                             |
| `${var/#pattern/string}` | Replace `pattern` at the start of `var` with `string`                               |
| `${var/%pattern/string}` | Replace `pattern` at the end of `var` with `string`                                 |
| `${var^word}`            | Uppercase the first character of `var` if it matches `word`                         |
| `${var^^word}`           | Uppercase the characters of `var` that match `word`                                 |
| `${var,word}`            | Lowercase the first character of `var` if it matches `word`                         |
| `${var,,word}`           | Lowercase the characters of `var` that match `word`                                 |
| `${var~word}`            | Swap the case of the first character of `var` if it matches `word`                  |
| `${var~~word}`           | Swap the case of the characters of `var` that match `word`                          |
| `${var:word}`            | Substring of `var` (offset:length = `word`)                                         |
| `${var@word}`            | Apply transformation `@word` to `var` (Q quote, E escapes, U/L case, a attributes…) |
| `${#var}`                | the length of `var` (`${#arr[@]}`: number of elements)                              |
| `${var:offset:length}`   | a substring                                                                         |
| `${!var}`                | indirection: the variable named by the value of `var`                               |
| `$(command)`             | command substitution: replaced by the output                                        |
| `$((expr))`              | arithmetic expansion: replaced by the result                                        |
| `<(command)`             | process substitution: read the output like a file                                   |

### Special variables

| Bash | What                                                                                          |
| ---- | --------------------------------------------------------------------------------------------- |
| `$0` | Name of the script or shell                                                                   |
| `$?` | Exit status of the last command (0 = success)                                                 |
| `$@` | All positional parameters; `"$@"` expands each one as a separate word                         |
| `$*` | All positional parameters; `"$*"` joins them into one string with the first IFS char          |
| `$#` | Number of positional parameters                                                               |
| `$$` | Process ID of the shell                                                                       |
| `$!` | Process ID of the most recent background job                                                  |
| `$-` | The letters of the shell options in effect (`e` after `set -e`, `i` in an interactive shell…) |
| `$_` | Last argument of the previous command                                                         |

### Shell variables

| Bash                     | What                                                                                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$HOME`                  | Home directory: where `cd` with no argument goes, and the value of `~`                                                                                                                    |
| `$PATH`                  | Colon-separated list of directories searched for commands (an empty entry is the current directory)                                                                                       |
| `$PWD`                   | Current working directory, as set by `cd`                                                                                                                                                 |
| `$OLDPWD`                | Previous working directory, as set by `cd` (where `cd -` goes)                                                                                                                            |
| `$IFS`                   | Characters word splitting and `read` split on (by default space, tab and newline)                                                                                                         |
| `$USER`                  | Current user name                                                                                                                                                                         |
| `$LOGNAME`               | Current user name, as set at login                                                                                                                                                        |
| `$SHELL`                 | Full path of the user's login shell (bash sets it when the environment has none)                                                                                                          |
| `$RANDOM`                | A random integer 0–32767 on each reference                                                                                                                                                |
| `$LINENO`                | Number of the line running now, in the script or function                                                                                                                                 |
| `$SECONDS`               | Seconds since the shell started                                                                                                                                                           |
| `$BASH_SOURCE`           | Array of the files that define the functions of `FUNCNAME`: `${BASH_SOURCE[0]}` is the file of the code running now (in a function, the file that defines it)                             |
| `$FUNCNAME`              | Array of the functions on the call stack: `${FUNCNAME[0]}` is the function running now, and in a script the last element is `main` (empty outside a function)                             |
| `$BASH_REMATCH`          | Array of the results of the last `[[ =~ ]]`: element 0 is the whole match, elements 1 and up are the parenthesised groups (empty after a match that fails)                                |
| `$PIPESTATUS`            | Array of the exit statuses of each command in the last foreground pipeline: one element for a single command                                                                              |
| `$COPROC`                | Array made by `coproc`: `[0]` is the descriptor that reads the co-process output, `[1]` the one that writes to its input                                                                  |
| `$COPROC_PID`            | Process ID of the co-process started by `coproc`                                                                                                                                          |
| `$REPLY`                 | The line `read` reads when given no name (with its leading and trailing spaces), and the line typed to `select`                                                                           |
| `$OPTARG`                | Argument of the option being processed by `getopts`                                                                                                                                       |
| `$OPTIND`                | Index of the next argument for `getopts` (1 at the start)                                                                                                                                 |
| `$HOSTNAME`              | Host name                                                                                                                                                                                 |
| `$UID`                   | Real user ID                                                                                                                                                                              |
| `$EUID`                  | Effective user ID, 0 for root                                                                                                                                                             |
| `$TMPDIR`                | Directory where bash (and other programs) make temporary files                                                                                                                            |
| `$LANG`                  | Locale of every category no `LC_` variable sets                                                                                                                                           |
| `$EDITOR`                | Default text editor                                                                                                                                                                       |
| `$CDPATH`                | Colon-separated list of directories `cd` searches for a relative directory name                                                                                                           |
| `$MAIL`                  | File an interactive shell checks for new mail (when `MAILPATH` is not set)                                                                                                                |
| `$MAILPATH`              | Colon-separated list of files an interactive shell checks for new mail                                                                                                                    |
| `$PS1`                   | Prompt of an interactive shell (a shell that is not interactive, as one running a script, leaves it unset, even when the environment gives it: `[ -z "$PS1" ]` tells which it is)         |
| `$PS2`                   | Prompt of an interactive shell when a command goes on to the next line (`>` by default)                                                                                                   |
| `$BASH`                  | Full path used to run this bash                                                                                                                                                           |
| `$BASHOPTS`              | Colon-separated list of the `shopt` options that are on                                                                                                                                   |
| `$BASHPID`               | Process ID of the bash process running this code: unlike `$$`, a subshell's own                                                                                                           |
| `$BASH_ALIASES`          | Associative array of the aliases: each key is a name, its value the text                                                                                                                  |
| `$BASH_ARGC`             | Array of the number of arguments of each frame of the call stack (kept up to date only with `shopt -s extdebug`)                                                                          |
| `$BASH_ARGV`             | Array of the arguments of each frame of the call stack, the last argument of the last call first (kept up to date only with `shopt -s extdebug`)                                          |
| `$BASH_ARGV0`            | Name of the shell or script (the same as `$0`)                                                                                                                                            |
| `$BASH_CMDS`             | Associative array of the commands `hash` remembers: each key is a name, its value the path                                                                                                |
| `$BASH_COMMAND`          | The command running now, or about to run; in a trap, the command that was running when the trap was triggered                                                                             |
| `$BASH_COMPAT`           | Compatibility level of the shell (such as `4.2` or `42`)                                                                                                                                  |
| `$BASH_ENV`              | File a non-interactive bash reads before it runs a script (when it is in the environment)                                                                                                 |
| `$BASH_EXECUTION_STRING` | The string given to `bash -c`                                                                                                                                                             |
| `$BASH_LINENO`           | Array of the line numbers where each function of `FUNCNAME` was called                                                                                                                    |
| `$BASH_LOADABLES_PATH`   | Colon-separated list of directories `enable -f` searches for loadable builtins                                                                                                            |
| `$BASH_SUBSHELL`         | Depth of subshells: 0 in the script's shell, 1 more in each subshell                                                                                                                      |
| `$BASH_VERSINFO`         | Array of the version of this bash: `[0]` the major version, `[1]` the minor, `[2]` the patch level                                                                                        |
| `$BASH_VERSION`          | Version of this bash (such as `5.2.21(1)-release`)                                                                                                                                        |
| `$BASH_XTRACEFD`         | File descriptor `set -x` writes its trace to (stderr when it is unset or empty)                                                                                                           |
| `$CHILD_MAX`             | Number of exited child processes whose status the shell remembers                                                                                                                         |
| `$COLUMNS`               | Width of the terminal, which `select` uses to lay out its menu (at a terminal, bash sets it each time a program it ran ends, `checkwinsize`; before that, only the environment gives it)  |
| `$COMP_CWORD`            | In a completion function: the index in `COMP_WORDS` of the word at the cursor                                                                                                             |
| `$COMP_LINE`             | In a completion function: the current command line                                                                                                                                        |
| `$COMP_POINT`            | In a completion function: the position of the cursor from the start of the line                                                                                                           |
| `$COMP_TYPE`             | In a completion function: the type of completion, as the number of a character (TAB, `?`, `!`, `@` or `%`)                                                                                |
| `$COMP_KEY`              | In a completion function: the key that called it                                                                                                                                          |
| `$COMP_WORDBREAKS`       | Characters Readline completion treats as word separators                                                                                                                                  |
| `$COMP_WORDS`            | In a completion function: the array of the words of the command line                                                                                                                      |
| `$COMPREPLY`             | Array a completion function fills with the possible completions                                                                                                                           |
| `$DIRSTACK`              | Array of the directory stack, in the order `dirs` shows (`pushd` and `popd` change it)                                                                                                    |
| `$EMACS`                 | When the environment has it with the value `t` at start, bash assumes it runs in an Emacs buffer and turns line editing off                                                               |
| `$ENV`                   | File an interactive shell in POSIX mode reads at start                                                                                                                                    |
| `$EPOCHREALTIME`         | Seconds since the Unix epoch, with microseconds, each time it is read                                                                                                                     |
| `$EPOCHSECONDS`          | Seconds since the Unix epoch, each time it is read                                                                                                                                        |
| `$EXECIGNORE`            | Colon-separated list of patterns: a file whose full path matches one is skipped when commands are looked up in `PATH`                                                                     |
| `$FCEDIT`                | Editor `fc` uses by default                                                                                                                                                               |
| `$FIGNORE`               | Colon-separated list of suffixes filename completion ignores                                                                                                                              |
| `$FUNCNEST`              | Maximum nesting level of function calls (when it is a number greater than 0)                                                                                                              |
| `$GLOBIGNORE`            | Colon-separated list of patterns whose matches filename expansion leaves out                                                                                                              |
| `$GROUPS`                | Array of the IDs of the groups the user is in                                                                                                                                             |
| `$histchars`             | Characters of history expansion (`!`, `^` and `#` by default)                                                                                                                             |
| `$HISTCMD`               | History number of the current command                                                                                                                                                     |
| `$HISTCONTROL`           | How lines are saved in the history (`ignorespace`, `ignoredups`, `ignoreboth`, `erasedups`)                                                                                               |
| `$HISTFILE`              | File the command history is saved to (`~/.bash_history` by default; a shell running a script keeps no history)                                                                            |
| `$HISTFILESIZE`          | Maximum number of lines of the history file                                                                                                                                               |
| `$HISTIGNORE`            | Colon-separated list of patterns of the lines not saved in the history                                                                                                                    |
| `$HISTSIZE`              | Maximum number of commands kept in the history (500 by default)                                                                                                                           |
| `$HISTTIMEFORMAT`        | `strftime` format in which `history` shows the time of each command (when it is set, the times are saved too)                                                                             |
| `$HOSTFILE`              | File in the format of `/etc/hosts` used to complete host names                                                                                                                            |
| `$HOSTTYPE`              | Type of the machine bash runs on (such as `x86_64`)                                                                                                                                       |
| `$IGNOREEOF`             | Number of EOF characters (Ctrl-D) an interactive shell ignores before it exits                                                                                                            |
| `$INPUTRC`               | Readline's init file (instead of `~/.inputrc`)                                                                                                                                            |
| `$INSIDE_EMACS`          | When the environment has it at start, bash assumes it runs in an Emacs buffer (and may turn line editing off)                                                                             |
| `$LC_ALL`                | Locale of every category, over `LANG` and the other `LC_` variables                                                                                                                       |
| `$LC_COLLATE`            | Locale of the order of filename expansion results and of ranges in patterns (`[a-z]`)                                                                                                     |
| `$LC_CTYPE`              | Locale of characters and of character classes in patterns (`[[:alpha:]]`)                                                                                                                 |
| `$LC_MESSAGES`           | Locale used to translate `$"…"` strings                                                                                                                                                   |
| `$LC_NUMERIC`            | Locale of number formatting                                                                                                                                                               |
| `$LC_TIME`               | Locale of date and time formatting                                                                                                                                                        |
| `$LINES`                 | Height of the terminal, which `select` uses to lay out its menu (at a terminal, bash sets it each time a program it ran ends, `checkwinsize`; before that, only the environment gives it) |
| `$MACHTYPE`              | System type bash runs on, as cpu-company-system (such as `x86_64-pc-linux-gnu`)                                                                                                           |
| `$MAILCHECK`             | How often, in seconds, an interactive shell checks for mail (60 by default)                                                                                                               |
| `$MAPFILE`               | Array `mapfile` (`readarray`) fills when given no name                                                                                                                                    |
| `$OPTERR`                | Unless it is 0, `getopts` prints its error messages (it is 1 by default)                                                                                                                  |
| `$OSTYPE`                | Operating system bash runs on (such as `linux-gnu`)                                                                                                                                       |
| `$POSIXLY_CORRECT`       | When it is set, bash runs in POSIX mode                                                                                                                                                   |
| `$PPID`                  | Process ID of the shell's parent process                                                                                                                                                  |
| `$PROMPT_COMMAND`        | Commands an interactive shell runs before each prompt                                                                                                                                     |
| `$PROMPT_DIRTRIM`        | Number of trailing directories `\w` and `\W` keep in the prompt                                                                                                                           |
| `$PS0`                   | String an interactive shell prints after it reads a command, before it runs it                                                                                                            |
| `$PS3`                   | Prompt of `select` (`#?` when it is not set)                                                                                                                                              |
| `$PS4`                   | Prefix of each line `set -x` prints (`+` by default; its first character is repeated for each level of nesting)                                                                           |
| `$READLINE_ARGUMENT`     | In a command bound with `bind -x`: the numeric argument given                                                                                                                             |
| `$READLINE_LINE`         | In a command bound with `bind -x`: the contents of Readline's line                                                                                                                        |
| `$READLINE_MARK`         | In a command bound with `bind -x`: the position of the mark                                                                                                                               |
| `$READLINE_POINT`        | In a command bound with `bind -x`: the position of the cursor                                                                                                                             |
| `$SHELLOPTS`             | Colon-separated list of the `set -o` options that are on                                                                                                                                  |
| `$SHLVL`                 | Nesting level of bash: 1 more in each bash started from another                                                                                                                           |
| `$SRANDOM`               | A random 32-bit number on each reference (it cannot be seeded)                                                                                                                            |
| `$TIMEFORMAT`            | Format of the timing `time` prints (`%R` elapsed, `%U` user and `%S` system time)                                                                                                         |
| `$TMOUT`                 | Default timeout of `read` and `select`, in seconds (in an interactive shell, how long it waits for a command before it exits)                                                             |

### Redirections

| Bash           | What                                                             |
| -------------- | ---------------------------------------------------------------- |
| `> file`       | Write stdout (fd 1) to file `file` (overwrite)                   |
| `>> file`      | Append stdout (fd 1) to the end of file `file`                   |
| `< file`       | Read file `file` as stdin (fd 0)                                 |
| `>\| file`[^1] | Write stdout (fd 1) to file, overwriting even with noclobber set |
| `<> file`      | Open `file` for reading and writing as stdin (fd 0)              |
| `&> file`      | Write both stdout and stderr to `file` (overwrite)               |
| `&>> file`     | Append both stdout and stderr to `file`                          |
| `2>&1`         | Send stderr (fd 2) to the same place as stdout (fd 1)            |
| `2>/dev/null`  | discard stderr                                                   |
| `<<EOF`        | here-document: the following lines up to `EOF` become stdin      |
| `<<< word`     | here-string: the string becomes stdin                            |

### Operators

| Bash       | What                                                                |
| ---------- | ------------------------------------------------------------------- |
| `&&`       | Run the right side only if the left succeeds (exit 0)               |
| `\|\|`[^1] | Run the right side only if the left fails (non-zero exit)           |
| `;`        | Command separator; run the next command regardless of the result    |
| `&`        | Run the left command in the background and continue without waiting |
| `\|`[^1]   | Pipe: send stdout of the left command to stdin of the right         |
| `\|&`[^1]  | Pipe stdout and stderr of the left command to stdin of the right    |
| `;;`       | End this case branch                                                |
| `;&`       | Fall through into the next case branch                              |
| `;;&`      | Continue testing the following case patterns                        |

### Tests

| Bash               | What                                                                          |
| ------------------ | ----------------------------------------------------------------------------- |
| `[ -a x ]`         | exists (same as `-e`, obsolescent)                                            |
| `[ -g x ]`         | has the setgid bit set                                                        |
| `[ -u x ]`         | has the setuid bit set                                                        |
| `[ -k x ]`         | has the sticky bit set                                                        |
| `[ -O x ]`         | is owned by the effective user ID                                             |
| `[ -G x ]`         | is owned by the effective group ID                                            |
| `[ -N x ]`         | was modified since it was last read                                           |
| `[ -R x ]`         | is the name of a variable set as a name reference                             |
| `[ -e x ]`         | exists                                                                        |
| `[ -f x ]`         | is an existing regular file                                                   |
| `[ -d x ]`         | is an existing directory                                                      |
| `[ -L x ]`         | is a symbolic link                                                            |
| `[ -h x ]`         | is a symbolic link                                                            |
| `[ -r x ]`         | is readable                                                                   |
| `[ -w x ]`         | is writable                                                                   |
| `[ -x x ]`         | is executable                                                                 |
| `[ -s x ]`         | is a non-empty file                                                           |
| `[ -p x ]`         | is a named pipe                                                               |
| `[ -S x ]`         | is a socket                                                                   |
| `[ -b x ]`         | is a block device                                                             |
| `[ -c x ]`         | is a character device                                                         |
| `[ -t x ]`         | is a file descriptor open on a terminal                                       |
| `[ -z x ]`         | is an empty string                                                            |
| `[ -n x ]`         | is a non-empty string                                                         |
| `[ -v x ]`         | is the name of a set variable                                                 |
| `[ -o x ]`         | is an enabled shell option                                                    |
| `[ a = b ]`        | strings are equal (the right side is plain text, not a pattern)               |
| `[ a == b ]`       | strings are equal (the right side is plain text, not a pattern)               |
| `[ a != b ]`       | strings differ                                                                |
| `[ a =~ b ]`       | left side matches the regex (ERE) on the right; captures go to `BASH_REMATCH` |
| `[ a < b ]`        | sorts before (lexicographically)                                              |
| `[ a > b ]`        | sorts after (lexicographically)                                               |
| `[ a -eq b ]`      | numbers are equal                                                             |
| `[ a -ne b ]`      | numbers are not equal                                                         |
| `[ a -lt b ]`      | less than                                                                     |
| `[ a -le b ]`      | less than or equal                                                            |
| `[ a -gt b ]`      | greater than                                                                  |
| `[ a -ge b ]`      | greater than or equal                                                         |
| `[ a -nt b ]`      | left file is newer                                                            |
| `[ a -ot b ]`      | left file is older                                                            |
| `[ a -ef b ]`      | refer to the same file                                                        |
| `[ a && b ]`       | both conditions are true                                                      |
| `[ a \|\| b ]`[^1] | either condition is true                                                      |
| `[ a -a b ]`       | both are true (AND, obsolescent)                                              |
| `[ a -o b ]`       | either is true (OR, obsolescent)                                              |

### Syntax

| Bash         | What                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------ |
| `if`         | Start of the condition: if the last of the commands up to `then` exits 0, the `then` branch runs |
| `then`       | Start of the branch run when the condition is true                                               |
| `elif`       | Test another condition if the previous ones were false                                           |
| `else`       | Branch run when no condition was true                                                            |
| `fi`         | End of the `if` statement                                                                        |
| `for`        | Start of a `for` loop                                                                            |
| `while`      | Repeat while the condition exits 0                                                               |
| `until`      | Repeat until the condition exits 0                                                               |
| `in`         | Introduces the list of values to iterate over                                                    |
| `do`         | Start of the loop body                                                                           |
| `done`       | End of the loop body                                                                             |
| `case`       | Match a value against patterns and run the matching branch                                       |
| `esac`       | End of the `case` statement                                                                      |
| `select`     | Show a numbered menu for the user to pick from                                                   |
| `function`   | Function definition                                                                              |
| `{`          | Start of a command group (runs in the current shell)                                             |
| `}`          | End of a command group                                                                           |
| `(`          | Start of a subshell (changes do not affect the parent shell)                                     |
| `)`          | End of the subshell                                                                              |
| `!`          | Negate the exit status of the following command                                                  |
| `! pipeline` | Negate the exit status of the whole pipeline that follows                                        |
| `time`       | Measure and report the run time of the pipeline                                                  |
| `coproc`     | Start a coprocess with a two-way pipe                                                            |

### Builtins

| Bash        | What                                                                                                                                      |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `.`         | Run a file in the current shell (same as `source`)                                                                                        |
| `:`         | No-op that always succeeds; used in `while :` or to evaluate expansions                                                                   |
| `[`         | Evaluate a conditional expression; exit 0 if true (same as `test`, with a last argument `]`)                                              |
| `alias`     | Define a command alias                                                                                                                    |
| `bg`        | Resume a stopped job in the background                                                                                                    |
| `bind`      | Show or change Readline key bindings                                                                                                      |
| `break`     | Exit from a loop                                                                                                                          |
| `builtin`   | Run the shell builtin even if a function has the same name                                                                                |
| `caller`    | Print the caller context (debugging)                                                                                                      |
| `cd`        | Change the current directory                                                                                                              |
| `command`   | Run a command ignoring functions/aliases; `-v` is often used to check existence                                                           |
| `compgen`   | Generate completion candidates (used in completion functions)                                                                             |
| `complete`  | Register how a command's arguments are completed                                                                                          |
| `compopt`   | Change completion options while completing                                                                                                |
| `continue`  | Skip to the next loop iteration                                                                                                           |
| `declare`   | Declare variables and set attributes                                                                                                      |
| `dirs`      | Show the directory stack                                                                                                                  |
| `disown`    | Remove jobs from the job table (they survive shell exit)                                                                                  |
| `echo`      | Print arguments to stdout, separated by spaces                                                                                            |
| `enable`    | Enable or disable builtins                                                                                                                |
| `eval`      | Concatenate arguments and execute the result as a command (beware of injection)                                                           |
| `exec`      | Replace the shell with the command; without a command, apply redirections to the shell itself                                             |
| `exit`      | Exit the shell or script                                                                                                                  |
| `export`    | Export variables so child processes inherit them                                                                                          |
| `false`     | Do nothing and fail (exit 1)                                                                                                              |
| `fc`        | List history commands, or edit and re-run one in an editor                                                                                |
| `fg`        | Bring a job to the foreground                                                                                                             |
| `getopts`   | Parse script options one at a time (used as `while getopts …; do case … esac; done`; $OPTIND tracks the position)                         |
| `hash`      | Manage the command path cache                                                                                                             |
| `help`      | Show help for builtins                                                                                                                    |
| `history`   | Show or manipulate command history                                                                                                        |
| `jobs`      | List current jobs                                                                                                                         |
| `kill`      | Send a signal to a process (default TERM)                                                                                                 |
| `let`       | Evaluate arithmetic expressions (e.g. `let i++`)                                                                                          |
| `local`     | Declare variables local to the current function                                                                                           |
| `logout`    | Exit a login shell (an error in other shells)                                                                                             |
| `mapfile`   | Read lines from stdin into an array                                                                                                       |
| `popd`      | Remove the top of the directory stack and cd to the new top; on success, print the stack as `dirs` does                                   |
| `print`     | Print the arguments (unlike `echo`, its options are well defined)                                                                         |
| `printf`    | Print formatted output (`%s` string, `%d` integer, `\n` newline…)                                                                         |
| `pushd`     | Push a directory onto the stack and cd to it (with no argument, exchange the top two entries); on success, print the stack as `dirs` does |
| `pwd`       | Print the current directory                                                                                                               |
| `read`      | Read a line from stdin into variables                                                                                                     |
| `readarray` | Read lines from stdin into an array (same as mapfile)                                                                                     |
| `readonly`  | Mark variables read-only                                                                                                                  |
| `return`    | Return from a function                                                                                                                    |
| `set`       | Set shell options or positional parameters                                                                                                |
| `setopt`    | Turn zsh options on                                                                                                                       |
| `shift`     | Shift positional parameters left ($2 becomes $1)                                                                                          |
| `shopt`     | Set or show bash-specific shell options                                                                                                   |
| `source`    | Run a file in the current shell (its variables and functions persist)                                                                     |
| `suspend`   | Suspend the shell (resume it with `fg`)                                                                                                   |
| `test`      | Evaluate a conditional expression; exit 0 if true (same as `[ ]`)                                                                         |
| `times`     | Print accumulated CPU times                                                                                                               |
| `trap`      | Run a command when a signal or event occurs                                                                                               |
| `true`      | Do nothing and succeed (exit 0)                                                                                                           |
| `type`      | Show how a name would be interpreted (builtin, function, file…)                                                                           |
| `typeset`   | Declare variables and set attributes (same as declare)                                                                                    |
| `ulimit`    | Set or show resource limits                                                                                                               |
| `umask`     | Set or show the file creation mask (permissions removed from new files)                                                                   |
| `unalias`   | Remove an alias                                                                                                                           |
| `unset`     | Unset variables or functions                                                                                                              |
| `unsetopt`  | Turn zsh options off                                                                                                                      |
| `wait`      | Wait for background jobs to finish                                                                                                        |
| `whence`    | Show how a command name is interpreted (like bash's `type` / `command -v`)                                                                |

### Commands

| Bash                  | What                                                                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aa-status`           | Show the AppArmor status (loaded profiles)                                                                                                                                |
| `acpid`               | Daemon that handles ACPI events (power button and so on)                                                                                                                  |
| `add-apt-repository`  | Add an APT repository                                                                                                                                                     |
| `addgroup`            | Create a group (Debian, BusyBox)                                                                                                                                          |
| `adduser`             | Create a user (Debian's friendlier tool, or BusyBox/Alpine's)                                                                                                             |
| `afplay`              | Play an audio file                                                                                                                                                        |
| `alien`               | Convert between package formats (rpm, deb, tgz)                                                                                                                           |
| `ansible`             | Ansible: run one module on many hosts (ad-hoc command)                                                                                                                    |
| `ansible-playbook`    | Run an Ansible playbook (YAML)                                                                                                                                            |
| `apache2`             | Apache HTTP server (Debian family)                                                                                                                                        |
| `apache2ctl`          | Control the Apache HTTP server (Debian family)                                                                                                                            |
| `apachectl`           | Control the Apache HTTP server                                                                                                                                            |
| `apk`                 | Alpine Linux package manager                                                                                                                                              |
| `apparmor_status`     | Show the AppArmor status (loaded profiles)                                                                                                                                |
| `apropos`             | Search the manual page names and descriptions for a keyword                                                                                                               |
| `apt`                 | Debian/Ubuntu package manager (interactive APT; scripts should use `apt-get`)                                                                                             |
| `apt-cache`           | Search and show the APT package cache                                                                                                                                     |
| `apt-file`            | Search the files that packages contain                                                                                                                                    |
| `apt-get`             | Debian/Ubuntu package manager (APT)                                                                                                                                       |
| `apt-key`             | Manage keys that APT trusts (deprecated)                                                                                                                                  |
| `apt-mark`            | Mark APT packages (automatic, manual, held)                                                                                                                               |
| `ar`                  | Create, modify and extract archives such as static libraries (.a)                                                                                                         |
| `arch`                | Print the machine architecture (same as `uname -m`)                                                                                                                       |
| `aria2c`              | Fast downloader (several connections)                                                                                                                                     |
| `arp`                 | Show or change the ARP table (IP to MAC address)                                                                                                                          |
| `at`                  | Run commands once at a given time                                                                                                                                         |
| `atop`                | Show and record system and process resource use                                                                                                                           |
| `atq`                 | List pending `at` jobs                                                                                                                                                    |
| `atrm`                | Remove `at` jobs                                                                                                                                                          |
| `auditctl`            | Show or change Linux audit rules                                                                                                                                          |
| `aureport`            | Produce summary reports from the audit log                                                                                                                                |
| `ausearch`            | Search the audit log                                                                                                                                                      |
| `awk`                 | Pattern-scanning language that processes lines and fields (`$1` = first field)                                                                                            |
| `aws`                 | AWS CLI (a service and a command: `aws s3 cp`)                                                                                                                            |
| `az`                  | Azure CLI (`az group command`)                                                                                                                                            |
| `b2sum`               | Compute or check BLAKE2 checksums                                                                                                                                         |
| `base64`              | Base64 encode or decode                                                                                                                                                   |
| `basename`            | Strip directory (and optional suffix) from a path                                                                                                                         |
| `bash`                | Run the bash shell (a script or a command string)                                                                                                                         |
| `batch`               | Run commands when the system load is low                                                                                                                                  |
| `bazel`               | Bazel: build and test from source (`bazel STARTUP-OPTIONS COMMAND OPTIONS TARGETS`)                                                                                       |
| `bc`                  | Arbitrary-precision calculator (for decimals: `echo "1.5*2" \| bc`[^1])                                                                                                   |
| `bless`               | Set the startup disk (macOS)                                                                                                                                              |
| `blkid`               | Show the type and UUID of block devices                                                                                                                                   |
| `blockdev`            | Show or change settings of a block device                                                                                                                                 |
| `brctl`               | Configure Ethernet bridges (old; use `ip link` and `bridge`)                                                                                                              |
| `brew`                | Homebrew (package manager for macOS and Linux)                                                                                                                            |
| `bridge`              | Show or change bridge settings and forwarding tables                                                                                                                      |
| `btrfs`               | Manage Btrfs file systems (`subvolume`, `filesystem`, `scrub`)                                                                                                            |
| `btrfs-convert`       | Convert ext2/3/4 to Btrfs (or roll back)                                                                                                                                  |
| `buildifier`          | Format and lint Bazel's Starlark files (BUILD, `.bzl`…)                                                                                                                   |
| `buildozer`           | Edit Bazel's BUILD files with commands                                                                                                                                    |
| `bundle`              | Manage Ruby dependencies (Bundler)                                                                                                                                        |
| `bunzip2`             | Decompress bzip2 files                                                                                                                                                    |
| `bzcat`               | Decompress bzip2 files to stdout                                                                                                                                          |
| `bzip2`               | Compress or decompress bzip2 files                                                                                                                                        |
| `c++`                 | C++ compiler (the system's default; g++ on most Linux systems)                                                                                                            |
| `caffeinate`          | Keep the Mac awake while running a command                                                                                                                                |
| `cal`                 | Show a calendar                                                                                                                                                           |
| `cancel`              | Cancel print jobs                                                                                                                                                         |
| `cargo`               | Rust build tool and package manager                                                                                                                                       |
| `cat`                 | Concatenate files and print to stdout                                                                                                                                     |
| `cc`                  | C compiler (the system's default; GCC on most Linux systems)                                                                                                              |
| `cfdisk`              | Edit partitions with a menu interface                                                                                                                                     |
| `chage`               | Show or change password aging settings                                                                                                                                    |
| `chattr`              | Change file attributes (immutable and more)                                                                                                                               |
| `chcon`               | Change the SELinux context of files                                                                                                                                       |
| `chflags`             | Change file flags (`hidden`, `uchg` and so on)                                                                                                                            |
| `chgrp`               | Change the group of files                                                                                                                                                 |
| `chkconfig`           | Configure SysV services to start at boot (Red Hat family)                                                                                                                 |
| `chmod`               | Change file permissions                                                                                                                                                   |
| `chown`               | Change file owner and group                                                                                                                                               |
| `chpasswd`            | Change passwords in bulk from `user:password` lines on stdin                                                                                                              |
| `chronyc`             | Query and control chrony (time synchronisation)                                                                                                                           |
| `chronyd`             | The chrony time synchronisation daemon                                                                                                                                    |
| `chroot`              | Run a command with a different root directory                                                                                                                             |
| `chsh`                | Change the login shell                                                                                                                                                    |
| `cksum`               | Print CRC checksums and byte counts                                                                                                                                       |
| `clang`               | C compiler (Clang)                                                                                                                                                        |
| `clang++`             | C++ compiler (Clang): reads `.c` files as C++ too                                                                                                                         |
| `clear`               | Clear the terminal screen                                                                                                                                                 |
| `cloud-init`          | Configure a cloud instance at first boot                                                                                                                                  |
| `cmake`               | CMake: generate a build system (Makefiles, Ninja) from build settings                                                                                                     |
| `cmp`                 | Compare two files byte by byte                                                                                                                                            |
| `codesign`            | Sign code and verify signatures                                                                                                                                           |
| `column`              | Format input into columns                                                                                                                                                 |
| `comm`                | Compare two sorted files line by line (3 columns: only in the first, only in the second, in both)                                                                         |
| `configure`           | The `./configure` script that sets up a source build                                                                                                                      |
| `cosign`              | Sign and verify container images and more (Sigstore)                                                                                                                      |
| `cp`                  | Copy files and directories                                                                                                                                                |
| `cpio`                | Create or extract archives (file names come from stdin)                                                                                                                   |
| `createrepo`          | Build yum repository metadata for a directory of RPMs                                                                                                                     |
| `crontab`             | Edit or list a user's cron table (scheduled jobs)                                                                                                                         |
| `cryptsetup`          | Set up and open encrypted disks (LUKS and others)                                                                                                                         |
| `csplit`              | Split a file at lines that match patterns                                                                                                                                 |
| `csrutil`             | Show or change System Integrity Protection (SIP)                                                                                                                          |
| `curl`                | Transfer data to or from a URL (HTTP requests etc.)                                                                                                                       |
| `cut`                 | Cut out selected fields or characters from each line                                                                                                                      |
| `cygpath`             | Convert between Windows and Unix paths (Cygwin, MSYS2, Git Bash)                                                                                                          |
| `date`                | Print or set the date and time                                                                                                                                            |
| `dc`                  | Reverse-Polish desk calculator                                                                                                                                            |
| `dd`                  | Copy and convert data in blocks (careful when writing to disks)                                                                                                           |
| `debugfs`             | Examine and fix an ext2/ext3/ext4 file system interactively                                                                                                               |
| `defaults`            | Read and write macOS preferences (defaults)                                                                                                                               |
| `depmod`              | Rebuild the kernel module dependency list                                                                                                                                 |
| `df`                  | Report file system disk space                                                                                                                                             |
| `dhclient`            | Get an address by DHCP                                                                                                                                                    |
| `dhcpd`               | ISC DHCP server (daemon)                                                                                                                                                  |
| `diff`                | Compare files line by line                                                                                                                                                |
| `diff3`               | Compare three files (for a three-way merge)                                                                                                                               |
| `dig`                 | Query DNS servers                                                                                                                                                         |
| `dircolors`           | Print the color settings (`LS_COLORS`) for `ls`                                                                                                                           |
| `dirname`             | Strip the last component from a path                                                                                                                                      |
| `diskutil`            | Manage disks, partitions and volumes (macOS)                                                                                                                              |
| `ditto`               | Copy or archive files and folders, keeping metadata                                                                                                                       |
| `dkms`                | Rebuild out-of-tree kernel modules on every kernel update (DKMS)                                                                                                          |
| `dmesg`               | Show kernel messages                                                                                                                                                      |
| `dmidecode`           | Show hardware information from the BIOS/UEFI (DMI)                                                                                                                        |
| `dnf`                 | Fedora/RHEL package manager                                                                                                                                               |
| `dnssec-keygen`       | Generate DNSSEC keys                                                                                                                                                      |
| `dnssec-signzone`     | Sign a zone with DNSSEC                                                                                                                                                   |
| `doas`                | Run a command as another user (root by default; the OpenBSD alternative to sudo)                                                                                          |
| `docker`              | Manage Docker containers                                                                                                                                                  |
| `dos2unix`            | Convert line endings from CRLF to LF                                                                                                                                      |
| `dot_clean`           | Merge or remove `._` AppleDouble files                                                                                                                                    |
| `doveadm`             | Administer Dovecot (IMAP/POP3 server)                                                                                                                                     |
| `doveconf`            | Show the Dovecot configuration                                                                                                                                            |
| `dpkg`                | Manage Debian packages (.deb) directly                                                                                                                                    |
| `dpkg-architecture`   | Print Debian build architecture values                                                                                                                                    |
| `dpkg-deb`            | Inspect, build and unpack .deb packages                                                                                                                                   |
| `dpkg-query`          | Query installed Debian packages                                                                                                                                           |
| `dpkg-reconfigure`    | Reconfigure an installed package                                                                                                                                          |
| `dracut`              | Build an initramfs (Red Hat and SUSE families)                                                                                                                            |
| `dscacheutil`         | Query and flush the directory service and DNS caches                                                                                                                      |
| `dscl`                | Read and write directory service data: users and groups (macOS)                                                                                                           |
| `dstat`               | Show CPU, disk, network and other statistics together                                                                                                                     |
| `du`                  | Estimate disk usage                                                                                                                                                       |
| `dump`                | Back up a file system                                                                                                                                                     |
| `dumpe2fs`            | Show the superblock and block group information of ext2/ext3/ext4                                                                                                         |
| `e2fsck`              | Check and repair ext2/ext3/ext4 file systems                                                                                                                              |
| `e2label`             | Show or set the label of an ext2/ext3/ext4 file system                                                                                                                    |
| `ed`                  | Line-oriented text editor                                                                                                                                                 |
| `efibootmgr`          | Show or change UEFI boot entries                                                                                                                                          |
| `emacs`               | Emacs text editor                                                                                                                                                         |
| `env`                 | Run a command with a modified environment, or print the environment                                                                                                       |
| `envsubst`            | Replace `$VAR` and `${VAR}` in text with environment variables (for templates)                                                                                            |
| `ethtool`             | Show or change network card settings (speed, link state)                                                                                                                  |
| `exim`                | Exim mail server: send mail and handle its queue                                                                                                                          |
| `expand`              | Convert tabs to spaces                                                                                                                                                    |
| `expect`              | Drive an interactive program by a script (Tcl): `spawn` starts it, `expect` waits for its output, `send` types to it                                                      |
| `exportfs`            | Manage the list of directories shared over NFS                                                                                                                            |
| `expr`                | Evaluate an expression and print the result (old style; today `$(( ))` or `[[ =~ ]]`)                                                                                     |
| `extlinux`            | Install the EXTLINUX boot loader on ext/Btrfs/XFS                                                                                                                         |
| `factor`              | Print the prime factors of integers                                                                                                                                       |
| `fail2ban-client`     | Control fail2ban (automatic banning of abusers)                                                                                                                           |
| `faillock`            | Show or reset failed-login counts and account lockouts                                                                                                                    |
| `faillog`             | Show or reset the record of failed logins                                                                                                                                 |
| `fdesetup`            | Show or set up FileVault disk encryption                                                                                                                                  |
| `fdisk`               | Edit an MBR/GPT partition table interactively                                                                                                                             |
| `file`                | Determine file type                                                                                                                                                       |
| `find`                | Search a directory tree for files matching conditions                                                                                                                     |
| `findmnt`             | Show mounted file systems                                                                                                                                                 |
| `finger`              | Show information about users                                                                                                                                              |
| `firewall-cmd`        | Control firewalld (the firewall)                                                                                                                                          |
| `flatpak`             | Manage Flatpak apps                                                                                                                                                       |
| `flock`               | Run a command while holding a lock (prevents concurrent runs)                                                                                                             |
| `fmt`                 | Reformat paragraphs to a given width                                                                                                                                      |
| `fold`                | Wrap long lines to a given width                                                                                                                                          |
| `free`                | Show memory and swap usage                                                                                                                                                |
| `fsck`                | Check and repair a file system                                                                                                                                            |
| `fsck.ext4`           | Check and repair an ext4 file system                                                                                                                                      |
| `fstrim`              | Tell the SSD about unused blocks (TRIM)                                                                                                                                   |
| `ftp`                 | Transfer files over FTP (no encryption)                                                                                                                                   |
| `fuser`               | Show which processes use files or ports                                                                                                                                   |
| `g++`                 | C++ compiler (GCC): reads `.c` files as C++ too and links libstdc++                                                                                                       |
| `gcc`                 | C compiler (GCC)                                                                                                                                                          |
| `gcloud`              | Google Cloud CLI (`gcloud group command`)                                                                                                                                 |
| `gdisk`               | Edit a GPT partition table interactively                                                                                                                                  |
| `genisoimage`         | Create an ISO 9660 disc image (successor of `mkisofs`)                                                                                                                    |
| `getcap`              | Show the file capabilities of files                                                                                                                                       |
| `getconf`             | Print system configuration values                                                                                                                                         |
| `getenforce`          | Show the SELinux mode (Enforcing, Permissive or Disabled)                                                                                                                 |
| `getent`              | Look up users, groups, hosts and other databases (`/etc/passwd`, LDAP…)                                                                                                   |
| `getfacl`             | Show the access control lists (ACLs) of files                                                                                                                             |
| `getopt`              | Parse command-line arguments and print them normalised: options first, other arguments after `--` (used as `eval set -- "$(getopt …)"`; supports long options)            |
| `gh`                  | GitHub CLI                                                                                                                                                                |
| `git`                 | Git version control                                                                                                                                                       |
| `go`                  | Go toolchain (build, test, modules)                                                                                                                                       |
| `gofmt`               | Format Go code                                                                                                                                                            |
| `golangci-lint`       | Run many Go linters at once                                                                                                                                               |
| `gosu`                | Run a command as another user (for container entrypoints; unlike sudo it keeps PID 1)                                                                                     |
| `gpasswd`             | Administer groups and their members                                                                                                                                       |
| `gpg`                 | GnuPG: verify signatures, encrypt, manage keys                                                                                                                            |
| `gpg-agent`           | GnuPG agent that holds keys and passphrases                                                                                                                               |
| `gpgconf`             | Manage GnuPG components                                                                                                                                                   |
| `gradle`              | Build a Java (and similar) project (Gradle: it runs the tasks of the build script)                                                                                        |
| `grep`                | Print lines matching a pattern (regex)                                                                                                                                    |
| `groupadd`            | Create a group                                                                                                                                                            |
| `groupdel`            | Delete a group                                                                                                                                                            |
| `groupmod`            | Modify a group                                                                                                                                                            |
| `groups`              | Print the groups a user belongs to                                                                                                                                        |
| `growpart`            | Grow a partition into the free space of the disk                                                                                                                          |
| `grpck`               | Check the integrity of `/etc/group` and `/etc/gshadow`                                                                                                                    |
| `grub-install`        | Install the GRUB boot loader on a disk                                                                                                                                    |
| `grub-mkconfig`       | Generate the GRUB configuration file (`grub.cfg`)                                                                                                                         |
| `grub2-install`       | Install GRUB 2 on a disk (Red Hat and SUSE families)                                                                                                                      |
| `grub2-mkconfig`      | Generate the GRUB 2 configuration file (`grub.cfg`)                                                                                                                       |
| `gsutil`              | Work with Cloud Storage (older CLI; today `gcloud storage`)                                                                                                               |
| `gunzip`              | Decompress gzip files                                                                                                                                                     |
| `gzip`                | Compress files with gzip                                                                                                                                                  |
| `halt`                | Halt the system                                                                                                                                                           |
| `hdiutil`             | Work with disk images, .dmg (macOS)                                                                                                                                       |
| `hdparm`              | Show or set parameters of ATA/SATA disks                                                                                                                                  |
| `head`                | Print the first part of files (default 10 lines)                                                                                                                          |
| `helm`                | Kubernetes package (chart) manager                                                                                                                                        |
| `hexdump`             | Dump files in hex                                                                                                                                                         |
| `host`                | Look up DNS names and addresses                                                                                                                                           |
| `hostname`            | Show or set the host name                                                                                                                                                 |
| `hostnamectl`         | Show or set the host name                                                                                                                                                 |
| `htop`                | Interactive process viewer (a richer `top`)                                                                                                                               |
| `htpasswd`            | Create or update password files for Apache Basic authentication                                                                                                           |
| `httpd`               | Apache HTTP server (Red Hat family)                                                                                                                                       |
| `hwclock`             | Show or set the hardware clock (RTC)                                                                                                                                      |
| `iconv`               | Convert text between character encodings                                                                                                                                  |
| `id`                  | Print a user's IDs and groups                                                                                                                                             |
| `ifconfig`            | Show or configure network interfaces (the older counterpart of `ip`)                                                                                                      |
| `ifdown`              | Bring a network interface down (ifupdown version; the network-scripts one in RHEL 8 takes only a name)                                                                    |
| `iftop`               | Show bandwidth use per connection in real time                                                                                                                            |
| `ifup`                | Bring a network interface up (ifupdown version, `/etc/network/interfaces`; the network-scripts one in RHEL 8 takes only a name)                                           |
| `info`                | Show documentation in GNU Info format                                                                                                                                     |
| `init`                | The first process; an argument switches the run level (`0` halt, `6` reboot)                                                                                              |
| `insmod`              | Load a kernel module from a file (no dependency handling)                                                                                                                 |
| `install`             | Copy files and set attributes                                                                                                                                             |
| `install_name_tool`   | Change library install names and rpaths in Mach-O files                                                                                                                   |
| `installer`           | Install .pkg installer packages                                                                                                                                           |
| `ionice`              | Run a command with a lower or higher priority for disk I/O                                                                                                                |
| `ioreg`               | Show the I/O Registry (hardware information)                                                                                                                              |
| `iostat`              | Report CPU and disk I/O statistics                                                                                                                                        |
| `iotop`               | Show disk I/O per process (needs root)                                                                                                                                    |
| `ip`                  | Show or change network configuration (iproute2)                                                                                                                           |
| `ip6tables`           | Manage IPv6 packet filter rules                                                                                                                                           |
| `ipconfig`            | Show IP configuration (macOS)                                                                                                                                             |
| `ipcrm`               | Remove System V IPC objects                                                                                                                                               |
| `ipcs`                | Show System V shared memory, semaphores and message queues                                                                                                                |
| `iptables`            | Manage Linux packet filter (firewall) rules                                                                                                                               |
| `iptables-restore`    | Load rules saved by `iptables-save`                                                                                                                                       |
| `iptables-save`       | Print all packet filter rules (in a form `iptables-restore` reads)                                                                                                        |
| `iptraf`              | Monitor network traffic with a terminal menu                                                                                                                              |
| `iptraf-ng`           | Monitor network traffic with a terminal menu                                                                                                                              |
| `iscsiadm`            | Manage the iSCSI initiator (discovery and login)                                                                                                                          |
| `iw`                  | Show or change wireless (nl80211) settings                                                                                                                                |
| `iwconfig`            | Show or change wireless interface settings (old)                                                                                                                          |
| `iwlist`              | List wireless information such as access points found (old)                                                                                                               |
| `jar`                 | Create, list and extract Java archives (.jar)                                                                                                                             |
| `java`                | Run a Java program (a class, a JAR, a module, or one source file)                                                                                                         |
| `javac`               | Compile Java source files into class files                                                                                                                                |
| `join`                | Join lines of two sorted files on a common field                                                                                                                          |
| `journalctl`          | Query the systemd journal (logs)                                                                                                                                          |
| `jq`                  | Filter and transform JSON                                                                                                                                                 |
| `kexec`               | Boot another kernel directly, without a firmware reboot                                                                                                                   |
| `keytool`             | Manage a keystore (keys and certificates). The command is written as an option (`-genkeypair`, `-list`…)                                                                  |
| `killall`             | Send a signal to processes by name (terminate by default)                                                                                                                 |
| `kind`                | Run Kubernetes clusters in Docker (for testing)                                                                                                                           |
| `kubeadm`             | Set up Kubernetes clusters (`init`, `join`, `reset`)                                                                                                                      |
| `kubectl`             | Control a Kubernetes cluster                                                                                                                                              |
| `kustomize`           | Build Kubernetes manifests from bases and overlays                                                                                                                        |
| `kvm`                 | Run a QEMU virtual machine with KVM enabled                                                                                                                               |
| `last`                | Show the history of logins, logouts and reboots (`/var/log/wtmp`)                                                                                                         |
| `lastb`               | Show failed login attempts (`/var/log/btmp`, root only)                                                                                                                   |
| `lastlog`             | Show each user's most recent login                                                                                                                                        |
| `launchctl`           | Manage launchd services, agents and daemons (macOS)                                                                                                                       |
| `ld`                  | GNU linker: link object files                                                                                                                                             |
| `ldapadd`             | Add LDIF entries to an LDAP directory                                                                                                                                     |
| `ldapdelete`          | Delete LDAP entries                                                                                                                                                       |
| `ldapmodify`          | Modify LDAP entries                                                                                                                                                       |
| `ldappasswd`          | Change an LDAP user password                                                                                                                                              |
| `ldapsearch`          | Search an LDAP directory                                                                                                                                                  |
| `ldconfig`            | Update the shared library cache                                                                                                                                           |
| `ldd`                 | Print the shared libraries a program uses                                                                                                                                 |
| `less`                | View text one screen at a time                                                                                                                                            |
| `link`                | Create a hard link to an existing file                                                                                                                                    |
| `lipo`                | Create, inspect and split universal (multi-architecture) binaries                                                                                                         |
| `ln`                  | Create links between files                                                                                                                                                |
| `locale`              | Show locale (language and region) settings                                                                                                                                |
| `locale-gen`          | Generate locale data                                                                                                                                                      |
| `locate`              | Find files quickly in a database of file names                                                                                                                            |
| `logger`              | Write to the system log (syslog/journal)                                                                                                                                  |
| `loginctl`            | Control systemd-logind sessions and users                                                                                                                                 |
| `logname`             | Print the name the user logged in with                                                                                                                                    |
| `logrotate`           | Rotate, compress and remove log files                                                                                                                                     |
| `look`                | Find lines of a sorted file that start with a string                                                                                                                      |
| `losetup`             | Set up and show loop devices (files used as block devices)                                                                                                                |
| `lp`                  | Print files                                                                                                                                                               |
| `lpq`                 | Show the print queue                                                                                                                                                      |
| `lpr`                 | Print files (BSD style)                                                                                                                                                   |
| `lprm`                | Cancel print jobs                                                                                                                                                         |
| `lpstat`              | Show the status of CUPS printers and jobs                                                                                                                                 |
| `ls`                  | List directory contents                                                                                                                                                   |
| `lsattr`              | List file attributes                                                                                                                                                      |
| `lsb_release`         | Print Linux distribution information                                                                                                                                      |
| `lsblk`               | List block devices (disks and partitions)                                                                                                                                 |
| `lscpu`               | Display CPU information                                                                                                                                                   |
| `lsdev`               | List I/O ports, IRQs and DMA channels in use                                                                                                                              |
| `lshw`                | Show detailed hardware configuration                                                                                                                                      |
| `lsinitrd`            | List the contents of an initramfs                                                                                                                                         |
| `lsipc`               | List System V IPC information                                                                                                                                             |
| `lslogins`            | List information about user accounts                                                                                                                                      |
| `lsmod`               | Show loaded kernel modules                                                                                                                                                |
| `lsof`                | List open files and sockets                                                                                                                                               |
| `lspci`               | List PCI devices                                                                                                                                                          |
| `lsscsi`              | List SCSI/SATA devices                                                                                                                                                    |
| `lsusb`               | List USB devices                                                                                                                                                          |
| `ltrace`              | Trace the library calls of a process                                                                                                                                      |
| `lvchange`            | Change attributes of a logical volume (activate, deactivate)                                                                                                              |
| `lvcreate`            | Create a logical volume (LV)                                                                                                                                              |
| `lvdisplay`           | Show details of logical volumes                                                                                                                                           |
| `lvextend`            | Extend a logical volume                                                                                                                                                   |
| `lvm`                 | LVM shell, or run an LVM subcommand                                                                                                                                       |
| `lvreduce`            | Reduce a logical volume (can lose data; careful)                                                                                                                          |
| `lvremove`            | Remove a logical volume                                                                                                                                                   |
| `lvresize`            | Resize a logical volume                                                                                                                                                   |
| `lvs`                 | List logical volumes, one per line                                                                                                                                        |
| `lvscan`              | Scan for logical volumes                                                                                                                                                  |
| `lzcat`               | Decompress lzma files to stdout                                                                                                                                           |
| `lzma`                | Compress or decompress in the lzma format (old; use `xz` now)                                                                                                             |
| `mail`                | Read and send mail from the command line                                                                                                                                  |
| `mailq`               | Show the mail queue                                                                                                                                                       |
| `mailx`               | Read and send mail from the command line (same as `mail`)                                                                                                                 |
| `make`                | Build targets from a Makefile                                                                                                                                             |
| `man`                 | Show the manual page of a command                                                                                                                                         |
| `md5sum`              | Compute MD5 checksums                                                                                                                                                     |
| `mdadm`               | Create and manage software RAID (md)                                                                                                                                      |
| `mdfind`              | Search files through the Spotlight index                                                                                                                                  |
| `mdls`                | Show the Spotlight metadata of a file                                                                                                                                     |
| `mdutil`              | Manage the Spotlight index                                                                                                                                                |
| `mesg`                | Allow or refuse messages from other users (`write`)                                                                                                                       |
| `microdnf`            | Minimal dnf for containers                                                                                                                                                |
| `mkdir`               | Create directories                                                                                                                                                        |
| `mkdocs`              | Build documentation sites from Markdown (MkDocs)                                                                                                                          |
| `mkdosfs`             | Create a FAT file system (same as `mkfs.vfat`)                                                                                                                            |
| `mke2fs`              | Create an ext2/ext3/ext4 file system                                                                                                                                      |
| `mkfifo`              | Make named pipes (FIFOs)                                                                                                                                                  |
| `mkfile`              | Create a file of a given size                                                                                                                                             |
| `mkfs`                | Build a file system (destroys the device's contents)                                                                                                                      |
| `mkfs.btrfs`          | Create a Btrfs file system                                                                                                                                                |
| `mkfs.ext4`           | Make an ext4 file system (destroys the device's contents)                                                                                                                 |
| `mkfs.vfat`           | Create a FAT file system                                                                                                                                                  |
| `mkfs.xfs`            | Create an XFS file system                                                                                                                                                 |
| `mkinitramfs`         | Build an initial RAM file system (initramfs; Debian family)                                                                                                               |
| `mkinitrd`            | Build an initial RAM disk (initrd; old Red Hat systems)                                                                                                                   |
| `mkisofs`             | Create an ISO 9660 disc image                                                                                                                                             |
| `mknod`               | Create a device file or named pipe                                                                                                                                        |
| `mkswap`              | Set up a swap area (destroys the contents)                                                                                                                                |
| `mktemp`              | Create a unique temporary file and print its path                                                                                                                         |
| `modinfo`             | Show information about a kernel module (description, parameters, dependencies)                                                                                            |
| `modprobe`            | Load or remove kernel modules                                                                                                                                             |
| `more`                | View a file one screen at a time (the old, simple pager)                                                                                                                  |
| `mount`               | Mount a file system                                                                                                                                                       |
| `mount.cifs`          | Mount an SMB/CIFS share                                                                                                                                                   |
| `mountpoint`          | Check whether a directory is a mount point                                                                                                                                |
| `mpstat`              | Report per-processor CPU usage                                                                                                                                            |
| `mt`                  | Control a magnetic tape drive                                                                                                                                             |
| `mtr`                 | Keep tracing a route like `traceroute` and `ping` combined                                                                                                                |
| `mv`                  | Move or rename files                                                                                                                                                      |
| `mvn`                 | Build and manage a Java project (Maven: it runs lifecycle phases and plugin goals in order)                                                                               |
| `mysql`               | MySQL's command-line client: it sends SQL to the server (the SQL of `-e` or of the standard input is not read here)                                                       |
| `mysqldump`           | Dump MySQL databases or tables as SQL statements                                                                                                                          |
| `named-checkconf`     | Check the syntax of the BIND configuration                                                                                                                                |
| `named-checkzone`     | Check the syntax of a DNS zone file                                                                                                                                       |
| `named-compilezone`   | Check a zone file and convert it to another format                                                                                                                        |
| `nano`                | Text editor (beginner-friendly)                                                                                                                                           |
| `nc`                  | Connect or listen over TCP/UDP (port checks, data transfer)                                                                                                               |
| `ncal`                | Show a calendar with the days running down                                                                                                                                |
| `ncat`                | Versatile TCP/UDP connect and listen tool (Nmap version)                                                                                                                  |
| `net`                 | Administer Samba and Windows networking                                                                                                                                   |
| `netcat`              | Versatile TCP/UDP connect and listen tool (same as `nc`)                                                                                                                  |
| `netstat`             | Show connections, listening ports and routes (the older counterpart of `ss`)                                                                                              |
| `networkctl`          | Show network status from systemd-networkd                                                                                                                                 |
| `networksetup`        | Show or change network settings (macOS)                                                                                                                                   |
| `newaliases`          | Rebuild the alias database from `/etc/aliases`                                                                                                                            |
| `newgrp`              | Start a new shell with a different primary group                                                                                                                          |
| `nfsstat`             | Show NFS statistics                                                                                                                                                       |
| `nft`                 | Manage nftables (kernel packet filtering) rules                                                                                                                           |
| `nginx`               | nginx (web server and reverse proxy)                                                                                                                                      |
| `nice`                | Run a command with modified priority                                                                                                                                      |
| `ninja`               | Ninja: a fast build tool                                                                                                                                                  |
| `nl`                  | Number lines of files                                                                                                                                                     |
| `nm`                  | List the symbols of object files                                                                                                                                          |
| `nmap`                | Scan a network for open ports and services                                                                                                                                |
| `nmbd`                | Samba NetBIOS name service daemon                                                                                                                                         |
| `nmblookup`           | Look up NetBIOS names                                                                                                                                                     |
| `nmcli`               | Control NetworkManager                                                                                                                                                    |
| `nmon`                | Monitor and record system performance interactively                                                                                                                       |
| `nmtui`               | Configure NetworkManager with a terminal menu                                                                                                                             |
| `node`                | Run JavaScript (Node.js)                                                                                                                                                  |
| `nohup`               | Run a command immune to hangups (survives logout)                                                                                                                         |
| `npm`                 | Node.js package manager                                                                                                                                                   |
| `nproc`               | Print the number of usable CPUs (as in `make -j$(nproc)`)                                                                                                                 |
| `npx`                 | Run a package's command (fetching it if needed)                                                                                                                           |
| `nsenter`             | Run a command in another process's namespaces                                                                                                                             |
| `nslookup`            | Query DNS servers (interactive if run without a name)                                                                                                                     |
| `ntpd`                | The NTP time synchronisation daemon                                                                                                                                       |
| `ntpdate`             | Set the time once from an NTP server (old)                                                                                                                                |
| `ntpq`                | Query the NTP daemon (ntpd)                                                                                                                                               |
| `numfmt`              | Convert numbers to and from human-readable units (K, M, G)                                                                                                                |
| `nvme`                | Manage NVMe SSDs                                                                                                                                                          |
| `nvram`               | Show or set NVRAM variables                                                                                                                                               |
| `objdump`             | Show information (such as disassembly) of object files and executables                                                                                                    |
| `od`                  | Dump files in octal, hex and other formats                                                                                                                                |
| `open`                | Open files, folders, URLs and apps the macOS way                                                                                                                          |
| `openssl`             | OpenSSL: cryptography and certificate tool                                                                                                                                |
| `openvpn`             | OpenVPN (VPN client and server)                                                                                                                                           |
| `osascript`           | Run AppleScript or JavaScript (macOS)                                                                                                                                     |
| `oscap`               | Check system settings against a security baseline with OpenSCAP                                                                                                           |
| `otool`               | Show the contents of Mach-O binaries (macOS)                                                                                                                              |
| `parted`              | Create, change and delete partitions (MBR and GPT)                                                                                                                        |
| `partprobe`           | Tell the kernel about partition table changes                                                                                                                             |
| `passwd`              | Change a password                                                                                                                                                         |
| `paste`               | Merge lines of files side by side                                                                                                                                         |
| `patch`               | Apply a diff to files                                                                                                                                                     |
| `pathchk`             | Check whether a path name is valid and portable                                                                                                                           |
| `pbcopy`              | Copy stdin to the clipboard                                                                                                                                               |
| `pbpaste`             | Print the clipboard to stdout                                                                                                                                             |
| `perf`                | Linux performance analysis tool (profiling)                                                                                                                               |
| `perl`                | Run Perl (`-e` runs code given on the command line; common for one-liners instead of sed/awk)                                                                             |
| `pg_dump`             | Dump a PostgreSQL database as a script or an archive                                                                                                                      |
| `pgrep`               | Find PIDs by process name                                                                                                                                                 |
| `php`                 | Run PHP                                                                                                                                                                   |
| `pidof`               | Print the process IDs of a program                                                                                                                                        |
| `pidstat`             | Report per-process CPU, memory and I/O use                                                                                                                                |
| `ping`                | Check if a host is reachable with ICMP echo                                                                                                                               |
| `ping6`               | Check reachability over IPv6 with ICMP echo                                                                                                                               |
| `pinky`               | Show a lightweight `finger`-style report                                                                                                                                  |
| `pip`                 | Python package manager                                                                                                                                                    |
| `pip3`                | Python package manager                                                                                                                                                    |
| `pkg-config`          | Look up compile and link flags of libraries                                                                                                                               |
| `pkgutil`             | Inspect and expand installer packages (.pkg) and their receipts                                                                                                           |
| `pkill`               | Signal processes by name                                                                                                                                                  |
| `plutil`              | Check, convert and edit property list files                                                                                                                               |
| `pmset`               | Show or change power settings (macOS)                                                                                                                                     |
| `pnpm`                | Node.js package manager (pnpm)                                                                                                                                            |
| `podman`              | Podman: a Docker-compatible container tool (no daemon, runs rootless)                                                                                                     |
| `poetry`              | Python package and project manager (Poetry)                                                                                                                               |
| `postconf`            | Show or change Postfix settings                                                                                                                                           |
| `postfix`             | Control Postfix (mail server)                                                                                                                                             |
| `postqueue`           | Show or process the Postfix mail queue                                                                                                                                    |
| `postsuper`           | Manage the Postfix queue (delete, hold messages)                                                                                                                          |
| `poweroff`            | Halt the system and power it off                                                                                                                                          |
| `pr`                  | Paginate and format files for printing                                                                                                                                    |
| `printenv`            | Print environment variables                                                                                                                                               |
| `ps`                  | Report running processes                                                                                                                                                  |
| `psql`                | PostgreSQL's interactive terminal: it sends SQL and backslash commands to the server (the SQL of `-c` or of the standard input is not read here)                          |
| `pstree`              | Show processes as a tree                                                                                                                                                  |
| `purge`               | Flush the disk cache to free memory (for benchmarks)                                                                                                                      |
| `pv`                  | Copy the input to the output, showing the progress (bar, elapsed time, rate, estimate) on standard error (standard input when no file is given)                           |
| `pvcreate`            | Initialise a device as a physical volume (PV)                                                                                                                             |
| `pvdisplay`           | Show details of physical volumes                                                                                                                                          |
| `pvmove`              | Move data between physical volumes                                                                                                                                        |
| `pvremove`            | Remove the LVM label of a physical volume                                                                                                                                 |
| `pvs`                 | List physical volumes, one per line                                                                                                                                       |
| `pvscan`              | Scan for physical volumes                                                                                                                                                 |
| `pwck`                | Check the integrity of `/etc/passwd` and `/etc/shadow`                                                                                                                    |
| `pwconv`              | Move passwords from `/etc/passwd` into `/etc/shadow` (shadow passwords)                                                                                                   |
| `python3`             | Run the Python 3 interpreter                                                                                                                                              |
| `qemu-img`            | Create, convert and inspect QEMU virtual disk images                                                                                                                      |
| `qemu-system-x86_64`  | Run an x86-64 virtual machine with QEMU                                                                                                                                   |
| `radvd`               | Daemon that sends IPv6 router advertisements (RA)                                                                                                                         |
| `rbash`               | Run the restricted shell (bash started with the name `rbash`: as `bash -r`)                                                                                               |
| `readelf`             | Show the contents of ELF binaries                                                                                                                                         |
| `readlink`            | Print the target of a symbolic link                                                                                                                                       |
| `realpath`            | Print the resolved absolute path                                                                                                                                          |
| `reboot`              | Reboot the system                                                                                                                                                         |
| `rename`              | Rename many files by replacing part of the name                                                                                                                           |
| `renice`              | Change the priority (nice value) of running processes                                                                                                                     |
| `repoquery`           | Query package information from repositories                                                                                                                               |
| `reset`               | Reinitialize the terminal (for a garbled display)                                                                                                                         |
| `resize2fs`           | Resize an ext2/ext3/ext4 file system                                                                                                                                      |
| `resolvectl`          | Inspect DNS settings and resolve names via systemd-resolved                                                                                                               |
| `restore`             | Restore from a backup made by dump                                                                                                                                        |
| `restorecon`          | Restore the default SELinux context of files                                                                                                                              |
| `rev`                 | Reverse characters of each line                                                                                                                                           |
| `rg`                  | Recursively search the current directory for lines that match a pattern (a Rust regex; ripgrep). It skips files in `.gitignore`, hidden files and binary files by default |
| `rm`                  | Remove files (no trash; permanent)                                                                                                                                        |
| `rmdir`               | Remove empty directories                                                                                                                                                  |
| `rmmod`               | Unload a kernel module                                                                                                                                                    |
| `rndc`                | Control the BIND name server (named)                                                                                                                                      |
| `route`               | Show or change the IP routing table (old; use `ip route`)                                                                                                                 |
| `rpcinfo`             | Report the RPC services registered on a host                                                                                                                              |
| `rpm`                 | Install, query and verify RPM packages                                                                                                                                    |
| `rpm2cpio`            | Write an RPM as a cpio archive to stdout (to extract its files)                                                                                                           |
| `rpmbuild`            | Build RPM packages                                                                                                                                                        |
| `rsync`               | Sync files efficiently (local or remote)                                                                                                                                  |
| `runcon`              | Run a command in a given SELinux context                                                                                                                                  |
| `runlevel`            | Print the previous and current run level                                                                                                                                  |
| `rustc`               | Rust compiler                                                                                                                                                             |
| `rustup`              | Rust toolchain manager                                                                                                                                                    |
| `samba-tool`          | Administer a Samba Active Directory domain controller                                                                                                                     |
| `sar`                 | Collect, save and report system activity                                                                                                                                  |
| `say`                 | Speak text aloud                                                                                                                                                          |
| `scanelf`             | Scan ELF binaries (used in Alpine images to find needed libraries)                                                                                                        |
| `scp`                 | Copy files over SSH                                                                                                                                                       |
| `screen`              | Terminal multiplexer: sessions that keep running after you disconnect                                                                                                     |
| `screencapture`       | Take a screenshot                                                                                                                                                         |
| `script`              | Record everything shown in the terminal to a file                                                                                                                         |
| `scsi_id`             | Print the unique ID of a SCSI device                                                                                                                                      |
| `scutil`              | Show or set system configuration: host names, DNS and network (macOS)                                                                                                     |
| `sdiff`               | Compare two files side by side                                                                                                                                            |
| `sdparm`              | Show or set SCSI device parameters                                                                                                                                        |
| `security`            | Work with keychains, certificates and passwords (macOS)                                                                                                                   |
| `sed`                 | Stream editor: edit input line by line (substitute with `s/old/new/g`)                                                                                                    |
| `semanage`            | Manage SELinux policy settings (ports, files, booleans)                                                                                                                   |
| `sendmail`            | Send mail (command provided by Postfix, Exim and others)                                                                                                                  |
| `seq`                 | Print a sequence of numbers                                                                                                                                               |
| `service`             | Control services (SysV init; with systemd it calls `systemctl`)                                                                                                           |
| `sestatus`            | Show the SELinux status                                                                                                                                                   |
| `setcap`              | Set file capabilities on executables                                                                                                                                      |
| `setenforce`          | Switch the SELinux mode                                                                                                                                                   |
| `setfacl`             | Set the access control lists (ACLs) of files                                                                                                                              |
| `setsid`              | Run a command in a new session (detached from the terminal)                                                                                                               |
| `sfdisk`              | Script-friendly partition table editor                                                                                                                                    |
| `sftp`                | Transfer files over SSH (interactive)                                                                                                                                     |
| `sh`                  | Run the POSIX shell                                                                                                                                                       |
| `sha1sum`             | Compute SHA-1 checksums                                                                                                                                                   |
| `sha224sum`           | Compute SHA-224 checksums                                                                                                                                                 |
| `sha256sum`           | Compute SHA-256 checksums                                                                                                                                                 |
| `sha384sum`           | Compute SHA-384 checksums                                                                                                                                                 |
| `sha512sum`           | Compute SHA-512 checksums                                                                                                                                                 |
| `shasum`              | Compute SHA checksums (also on macOS)                                                                                                                                     |
| `shellcheck`          | Static analysis (lint) for shell scripts                                                                                                                                  |
| `shfmt`               | Format shell scripts                                                                                                                                                      |
| `showmount`           | Show an NFS server's exports and clients                                                                                                                                  |
| `shred`               | Overwrite a file so that it is hard to recover                                                                                                                            |
| `shuf`                | Shuffle lines or pick random ones                                                                                                                                         |
| `shutdown`            | Halt, power off or reboot the system                                                                                                                                      |
| `sips`                | Convert, resize and inspect images (built into macOS)                                                                                                                     |
| `slapadd`             | Load LDIF straight into an OpenLDAP database (server stopped)                                                                                                             |
| `slapcat`             | Dump an OpenLDAP database as LDIF                                                                                                                                         |
| `slapd`               | OpenLDAP server (daemon)                                                                                                                                                  |
| `slapindex`           | Rebuild OpenLDAP indexes                                                                                                                                                  |
| `sleep`               | Pause for a duration                                                                                                                                                      |
| `smartctl`            | Show S.M.A.R.T. data and run self-tests on a disk                                                                                                                         |
| `smartd`              | S.M.A.R.T. monitoring daemon                                                                                                                                              |
| `smbclient`           | Connect to SMB/CIFS shares like an FTP client                                                                                                                             |
| `smbcontrol`          | Send messages to Samba daemons                                                                                                                                            |
| `smbd`                | Samba file and print sharing daemon                                                                                                                                       |
| `smbpasswd`           | Set and manage Samba user passwords                                                                                                                                       |
| `smbstatus`           | Show Samba connections and locks                                                                                                                                          |
| `snap`                | Manage snap packages                                                                                                                                                      |
| `sntp`                | Check the clock offset against an NTP server (macOS)                                                                                                                      |
| `socat`               | Relay data both ways between two addresses (files, sockets, commands, terminals…)                                                                                         |
| `softwareupdate`      | Check for and install macOS and software updates                                                                                                                          |
| `sort`                | Sort lines                                                                                                                                                                |
| `spctl`               | Manage Gatekeeper assessments and policy                                                                                                                                  |
| `split`               | Split a file into pieces                                                                                                                                                  |
| `sponge`              | Read all of standard input first, then write it to a file, so that a pipeline that reads a file can write its output back to it``[^2]                                     |
| `sqlite3`             | SQLite's command-line shell: it opens a database file and runs SQL or dot-commands (the SQL is not read here)                                                             |
| `squidclient`         | Send requests to a Squid proxy and inspect it                                                                                                                             |
| `ss`                  | Show sockets (connections and listeners)                                                                                                                                  |
| `ssh`                 | Connect to a remote host over SSH (optionally run a command)                                                                                                              |
| `ssh-add`             | Add private keys to ssh-agent                                                                                                                                             |
| `ssh-agent`           | Start the authentication agent that holds private keys                                                                                                                    |
| `ssh-copy-id`         | Install public keys in the remote host's authorised_keys                                                                                                                  |
| `ssh-keygen`          | Create and manage SSH keys                                                                                                                                                |
| `ssh-keyscan`         | Fetch hosts' public keys (to add to known_hosts)                                                                                                                          |
| `sshd`                | SSH server (daemon)                                                                                                                                                       |
| `sshpass`             | Run a command that asks for a password interactively (ssh, scp…), supplying the password from the command line, a file or the environment                                 |
| `startx`              | Start the X Window System                                                                                                                                                 |
| `stat`                | Display file status (size, permissions, times…)                                                                                                                           |
| `stdbuf`              | Run a command with modified buffering of its standard streams                                                                                                             |
| `strace`              | Trace the system calls and signals of a process                                                                                                                           |
| `strings`             | Print the printable strings in a binary file                                                                                                                              |
| `strip`               | Remove symbols and debugging information from binaries                                                                                                                    |
| `stty`                | Show or change terminal settings                                                                                                                                          |
| `su`                  | Run a shell or command as another user (root by default)                                                                                                                  |
| `sudo`                | Run a command as another user (root by default)                                                                                                                           |
| `sum`                 | Print a simple checksum and block count of files (old format)                                                                                                             |
| `sw_vers`             | Print the macOS version                                                                                                                                                   |
| `swapoff`             | Disable swap areas                                                                                                                                                        |
| `swapon`              | Enable swap areas                                                                                                                                                         |
| `sync`                | Write cached data to disk                                                                                                                                                 |
| `sysctl`              | Show or change kernel parameters                                                                                                                                          |
| `syslinux`            | Install the SYSLINUX boot loader on a FAT file system                                                                                                                     |
| `system_profiler`     | Report hardware and software configuration (macOS)                                                                                                                        |
| `systemctl`           | Control systemd services                                                                                                                                                  |
| `systemd-cat`         | Send the output of a command, or stdin, to the journal                                                                                                                    |
| `systemd-delta`       | List systemd configuration files that override defaults                                                                                                                   |
| `systemd-run`         | Run a command as a transient systemd unit                                                                                                                                 |
| `systemsetup`         | Show or change system settings: sleep, time, remote login (macOS)                                                                                                         |
| `tac`                 | Print files in reverse line order                                                                                                                                         |
| `tail`                | Print the last part of files (default 10 lines)                                                                                                                           |
| `tar`                 | Create or extract tar archives                                                                                                                                            |
| `taskset`             | Pin a command or process to some CPUs, or show which it may use                                                                                                           |
| `tcpdump`             | Capture and show network packets                                                                                                                                          |
| `tee`                 | Copy stdin to stdout and to files                                                                                                                                         |
| `telinit`             | Tell the running init to change the run level                                                                                                                             |
| `telnet`              | Interactive TCP client (no encryption; used to test ports)                                                                                                                |
| `terraform`           | Terraform: infrastructure as code                                                                                                                                         |
| `testparm`            | Check the Samba configuration file (`smb.conf`)                                                                                                                           |
| `textutil`            | Convert text documents (txt, html, rtf, docx…)                                                                                                                            |
| `time`                | Measure the run time and resource use of a command (`/usr/bin/time`)                                                                                                      |
| `timedatectl`         | Show or set the system time and time zone                                                                                                                                 |
| `timeout`             | Run a command with a time limit                                                                                                                                           |
| `tmutil`              | Manage Time Machine backups                                                                                                                                               |
| `tmux`                | Terminal multiplexer: many sessions and windows in one terminal                                                                                                           |
| `top`                 | Display running processes in real time                                                                                                                                    |
| `touch`               | Update file timestamps; create empty files if missing                                                                                                                     |
| `tput`                | Query or control terminal capabilities (colors, cursor…)                                                                                                                  |
| `tr`                  | Translate or delete characters (stdin only)                                                                                                                               |
| `tracepath`           | Trace the route and the path MTU to a host (no root needed)                                                                                                               |
| `tracepath6`          | Trace the route and the path MTU over IPv6                                                                                                                                |
| `traceroute`          | Trace the route (routers) to a host                                                                                                                                       |
| `traceroute6`         | Trace the route to a host over IPv6                                                                                                                                       |
| `tree`                | List directory contents as a tree                                                                                                                                         |
| `truncate`            | Make a file shorter or longer (new bytes are zeros)                                                                                                                       |
| `tsort`               | Print a total order from pairs of ordered items (topological sort)                                                                                                        |
| `tty`                 | Show which terminal device stdin is attached to                                                                                                                           |
| `tune2fs`             | Show or change tunable settings of ext2/ext3/ext4                                                                                                                         |
| `tzselect`            | Choose a time zone interactively                                                                                                                                          |
| `udevadm`             | Control and inspect udev (device management)                                                                                                                              |
| `udevmonitor`         | Watch udev and kernel events (old name for `udevadm monitor`)                                                                                                             |
| `ufw`                 | Uncomplicated firewall (Ubuntu)                                                                                                                                           |
| `umount`              | Unmount file systems                                                                                                                                                      |
| `uname`               | Print system information                                                                                                                                                  |
| `unexpand`            | Convert spaces to tabs                                                                                                                                                    |
| `uniq`                | Collapse adjacent duplicate lines (usually after `sort`)                                                                                                                  |
| `unix2dos`            | Convert line endings from LF to CRLF                                                                                                                                      |
| `unlink`              | Remove a single file (a plainer `rm`)                                                                                                                                     |
| `unlzma`              | Decompress lzma files                                                                                                                                                     |
| `unshare`             | Run a command in new namespaces                                                                                                                                           |
| `unused_deps`         | Find the unused dependencies of Java-like rules``[^3]                                                                                                                     |
| `unxz`                | Decompress xz files                                                                                                                                                       |
| `unzip`               | Extract ZIP archives                                                                                                                                                      |
| `unzstd`              | Decompress zstd files                                                                                                                                                     |
| `update-alternatives` | Choose which of several commands provides a role (Debian family)                                                                                                          |
| `update-grub`         | Update the GRUB configuration (`grub-mkconfig -o /boot/grub/grub.cfg`)                                                                                                    |
| `update-initramfs`    | Create or update an initramfs (Debian family)                                                                                                                             |
| `update-rc.d`         | Configure SysV services to start at boot (Debian family)                                                                                                                  |
| `updatedb`            | Rebuild the file name database that `locate` uses (run as root)                                                                                                           |
| `uptime`              | Show how long the system has been up, and the load                                                                                                                        |
| `useradd`             | Create a user                                                                                                                                                             |
| `userdel`             | Delete a user                                                                                                                                                             |
| `usermod`             | Change a user                                                                                                                                                             |
| `users`               | Print the names of logged-in users on one line                                                                                                                            |
| `uuidgen`             | Generate a UUID                                                                                                                                                           |
| `uv`                  | Python package and project manager (uv)                                                                                                                                   |
| `vagrant`             | Build and manage development virtual machines from a Vagrantfile                                                                                                          |
| `vgchange`            | Change attributes of a volume group (activate, deactivate)                                                                                                                |
| `vgcreate`            | Create a volume group (VG)                                                                                                                                                |
| `vgdisplay`           | Show details of volume groups                                                                                                                                             |
| `vgextend`            | Add physical volumes to a volume group                                                                                                                                    |
| `vgreduce`            | Remove physical volumes from a volume group                                                                                                                               |
| `vgremove`            | Remove a volume group                                                                                                                                                     |
| `vgs`                 | List volume groups, one per line                                                                                                                                          |
| `vgscan`              | Scan for volume groups                                                                                                                                                    |
| `vi`                  | Text editor                                                                                                                                                               |
| `view`                | Open `vi` read-only                                                                                                                                                       |
| `vigr`                | Edit `/etc/group` safely, with locking                                                                                                                                    |
| `vim`                 | Text editor                                                                                                                                                               |
| `vimdiff`             | Show and edit differences between files in Vim                                                                                                                            |
| `vipw`                | Edit `/etc/passwd` safely, with locking                                                                                                                                   |
| `virsh`               | Manage virtual machines through libvirt (KVM and others)                                                                                                                  |
| `virt-install`        | Create a new virtual machine and start installing it                                                                                                                      |
| `visudo`              | Edit sudoers with a syntax check                                                                                                                                          |
| `vm_stat`             | Show virtual memory statistics                                                                                                                                            |
| `vmstat`              | Report virtual memory, process, CPU and I/O statistics                                                                                                                    |
| `w`                   | Show who is logged in and what they are doing                                                                                                                             |
| `wall`                | Send a message to the terminals of all logged-in users                                                                                                                    |
| `watch`               | Run a command periodically and show its output                                                                                                                            |
| `wc`                  | Count lines, words and bytes                                                                                                                                              |
| `wget`                | Download files from URLs                                                                                                                                                  |
| `whatis`              | Show a one-line description of a command                                                                                                                                  |
| `whereis`             | Locate the binary, source and manual page of a command                                                                                                                    |
| `which`               | Show the path found in PATH only (`type` or `command -v` tells what bash runs)                                                                                            |
| `who`                 | Show who is logged in                                                                                                                                                     |
| `whoami`              | Print the current user name                                                                                                                                               |
| `whois`               | Look up the registration of a domain or IP address                                                                                                                        |
| `winbindd`            | Samba daemon that connects to Windows domains (winbind)                                                                                                                   |
| `wipefs`              | Erase file system and RAID signatures                                                                                                                                     |
| `write`               | Send a message to another user's terminal                                                                                                                                 |
| `xargs`               | Build and run a command with arguments read from stdin                                                                                                                    |
| `xattr`               | Show or change extended attributes of files                                                                                                                               |
| `xauth`               | Manage X server authorisation (`.Xauthority`)                                                                                                                             |
| `xcode-select`        | Choose the active Xcode or Command Line Tools (macOS)                                                                                                                     |
| `xcodebuild`          | Build and test Xcode projects from the command line                                                                                                                       |
| `xcrun`               | Find and run Xcode developer tools (macOS)                                                                                                                                |
| `xfs_check`           | Check XFS consistency (old; use `xfs_repair -n`)                                                                                                                          |
| `xfs_db`              | Debug an XFS file system interactively                                                                                                                                    |
| `xfs_fsr`             | Defragment an XFS file system                                                                                                                                             |
| `xfs_growfs`          | Grow a mounted XFS file system                                                                                                                                            |
| `xfs_info`            | Show the geometry of a mounted XFS file system                                                                                                                            |
| `xfs_repair`          | Check and repair an XFS file system                                                                                                                                       |
| `xfsdump`             | Back up an XFS file system                                                                                                                                                |
| `xfsrestore`          | Restore from an `xfsdump` backup                                                                                                                                          |
| `xhost`               | Control which hosts and users can connect to the X server                                                                                                                 |
| `xorriso`             | Create ISO images and write optical discs                                                                                                                                 |
| `xxd`                 | Make a hex dump, or reverse one                                                                                                                                           |
| `xz`                  | Compress or decompress xz files (high ratio)                                                                                                                              |
| `xzcat`               | Decompress xz files to stdout                                                                                                                                             |
| `yarn`                | Node.js package manager (Yarn)                                                                                                                                            |
| `yes`                 | Output a string (default `y`) over and over                                                                                                                               |
| `yum`                 | RHEL/CentOS package manager (older; dnf replaces it)                                                                                                                      |
| `yum-config-manager`  | Show or change yum repository settings                                                                                                                                    |
| `yumdownloader`       | Download RPM packages without installing them                                                                                                                             |
| `zcat`                | Decompress gzip files to stdout                                                                                                                                           |
| `zgrep`               | Search files, compressed with gzip or not (same options as `grep`)                                                                                                        |
| `zip`                 | Create ZIP archives                                                                                                                                                       |
| `zless`               | Read a compressed file in a pager                                                                                                                                         |
| `zmore`               | Read a compressed file one screen at a time                                                                                                                               |
| `zstd`                | Compress or decompress zstd files (fast, good ratio)                                                                                                                      |
| `zstdcat`             | Decompress zstd files to stdout                                                                                                                                           |
| `zypper`              | Package manager of the SUSE family                                                                                                                                        |

---

[^1]: Note that the '\\' is a escape character, otherwise it dont work in markdown.
If you dont see it, then the escape is working.

[^2]: (sort f \| sponge f).
With no file it writes to standard output

[^3]: (kinds with `kt`, `java` or `android` in the name: `java_library`, `java_binary`…) and print the buildozer commands that remove them (it changes nothing itself)
