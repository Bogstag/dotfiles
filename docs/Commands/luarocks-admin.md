# luarocks-admin

## Help

```sh
Usage: luarocks-admin [-h] [--version] [--dev] [--server <server>]
       [--only-server <server>] [--only-sources <url>]
       [--namespace <namespace>] [--lua-dir <prefix>]
       [--lua-version <ver>] [--tree <tree>] [--local] [--global]
       [--no-project] [--force-lock] [--verbose] [--timeout <seconds>]
       [<command>] ...

LuaRocks 3.13.0, the Lua package manager

/home/bogge/.local/share/mise/installs/lua/5.5.1/luarocks/bin/luarocks-admin -
LuaRocks repository administration interface

Options:
   -h, --help            Show this help message and exit.
   --version             Show version info and exit.
   --dev                 Enable the sub-repositories in rocks servers for
                         rockspecs of in-development versions.
   --server <server>     Fetch rocks/rockspecs from this server (takes priority
                         over config file).
   --only-server <server>
                         Fetch rocks/rockspecs from this server only (overrides
                         any entries in the config file).
   --only-sources <url>  Restrict downloads to paths matching the given URL.
   --namespace <namespace>
                         Specify the rocks server namespace to use.
   --lua-dir <prefix>    Which Lua installation to use.
   --lua-version <ver>   Which Lua version to use.
   --tree <tree>         Which tree to operate on.
   --local               Use the tree in the user's home directory.
                         To enable it, see
                         '/home/bogge/.local/share/mise/installs/lua/5.5.1/luarocks/bin/luarocks-admin
                         help path'.
   --global              Use the system tree when `local_by_default` is `true`.
   --no-project          Do not use project tree even if running from a project
                         folder.
   --force-lock          Attempt to overwrite the lock for commands that require
                         exclusive access, such as 'install'
   --verbose             Display verbose output of commands executed.
   --timeout <seconds>   Timeout on network operations, in seconds.
                         0 means no timeout (wait forever). Default is 30.

Commands:
   help                  Show help for commands.
   completion            Output a shell completion script.
   add                   Add a rock or rockspec to a rocks server.
   make_manifest         Compile a manifest file for a repository.
   refresh_cache         Refresh local cache of a remote rocks server.
   remove                Remove a rock or rockspec from a rocks server.

Variables:
   Variables from the "variables" table of the configuration file can be
   overridden with VAR=VALUE assignments.

Run 'luarocks-admin' without any arguments to see the configuration.
```
