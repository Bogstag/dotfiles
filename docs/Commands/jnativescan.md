# jnativescan

## Help

```sh
The jnativescan tool can be used to find methods that may access native functionality when
run. This includes restricted method calls and 'native' method declarations.

Option                  Description
------                  -----------
-?, -h, --help          help
--add-modules <String>  List of root modules to scan
--class-path <Path>     The class path as used at runtime
--module-path <Path>    The module path as used at runtime
--print-native-access   print a comma separated list of modules that may
                          perform native access operations. ALL-UNNAMED is used
                          to indicate unnamed modules.
--release <Version>     The runtime version that will run the application
--version               Print version information and exit
```
