---
front_matter_title: Bindings
tag: hypr
---

# Bindings

Bindings for hyperland. Add new bindings or unbind defaults before replacing them. Keep only your personal keybinding overrides here.

- o.rebind - To rebind
- hl.unbind - To unbind
- o.bind - To bind

`hyprctl reload` to activate settings after changes

## Swedish keyboard

How can i press grave on swedish keyboard? I dont know what a grave is, but i think it is like this. This is how you Toggle Quake console: SUPER + SHIFT + grave And to Move window to Quake console is: SUPER + SHIFT + SHIFT + grave Anyway it is impossible with out rebinding some keys. code:49 => § is the button to the left of 1

## Current config

<!-- >>> start:bindings >>> -->

<!-- <<< end:bindings <<< -->

## Examples

### Hold keybinding

Ripped straight from Omarchy

```lua
local hold = { ignore_mods = true }
local keys = { "ALT + Alt_R" }

Where Right Alt types characters as AltGr, it records only once held alone
past the repeat delay, which any other key cancels. Hyprland resolves binds
against the first layout, so Right Alt is ISO_Level3_Shift when an AltGr
layout leads and Alt_R when one sits behind US. The press half doesn't
consume the key, or AltGr + 2 would be a partial match that swallows the 2.

if require("default.hypr.keyboard").altgr() then
    hold.long_press, hold.non_consuming = true, true
    table.insert(keys, "ISO_Level3_Shift")
end

for _, key in ipairs(keys) do
    o.bind_hold(key, "Start dictation (push-to-talk)", "omarchy-dictation start", "Stop dictation (push-to-talk)",
        "omarchy-dictation stop", hold)
end
```
