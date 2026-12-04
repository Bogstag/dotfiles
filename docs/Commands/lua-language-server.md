# lua-language-server

## Help

```sh
--check=<value>

    Perform a "diagnosis report" where the results of the diagnosis are written to the logpath.

    Example: --check=C:\Users\Me\path\to\workspace

--check_format=<value>

    Output format for the check results.
    - 'pretty': results are displayed to stdout in a human-readable format.
    - 'json': results are written to a file in JSON format. See --check_out_path

    Values: json, pretty

    Default: pretty

--checklevel=<value>

    To be used with --check. The minimum level of diagnostic that should be logged.
    Items with lower priority than the one listed here will not be written to the file.
    Options include, in order of priority:
    - Error
    - Warning
    - Information
    - Hint

    Default: Warning

    Example: --checklevel=Information

--configpath=<value>

    The location of the configuration file that will be loaded.
    Can be relative to the workspace.
    When provided, config files from elsewhere (such as from VS Code) will no longer be loaded.

    Example: --configpath=sumnekoLuaConfig.lua

--develop

    Enables development mode. This allows plugins to write to the logpath.

--doc=<value>

    Generate documentation from a workspace.
    The files will be written to the documentation output path passed
    in --doc_out_path.

    Example: --doc=C:/Users/Me/Documents/myLuaProject/

--doc_out_path=<value>

    The path to output generated documentation at.
    If --doc_out_path is missing, the documentation will be written
    to the current directory.
    See --doc for more info.

    Example: --doc_out_path=C:/Users/Me/Documents/myLuaProjectDocumentation

--doc_update=<value>

    Update existing documentation files at the given path.

--force-accept-workspace

    Allows the use of root/home directory as the workspace.

--help=<value>

    Print this message.

--locale=<value>

    The language to use. Defaults to en-us.
    Options can be found in locale/ .

    Example: --locale=zh-cn

--loglevel=<value>

    The minimum level of logging that should appear in the logfile.
    Can be used to log more detailed info for debugging and error reporting.
    Options:
    - error
    - warn
    - info
    - debug
    - trace

    Example: --loglevel=trace

--logpath=<value>

    Where the log should be written to.

    Default: ./log

    Example: --logpath=D:/luaServer/logs

--metapath=<value>

    Where the standard Lua library definition files should be generated to.

    Default: ./meta

    Example: --metapath=D:/sumnekoLua/metaDefintions

--socket=<value>

    Will communicate to a client over the specified TCP port instead of through stdio.

    Example: --socket=5050

--version

    Get the version of the Lua language server.
    This will print it to the command line and immediately exit.
```
