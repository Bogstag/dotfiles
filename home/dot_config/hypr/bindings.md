---
front_matter_title: Bindings
tag: hypr
---

# Bindings

Bindings for hyperland.
Add new bindings or unbind defaults before replacing them.
Keep only your personal keybinding overrides here.

- o.rebind - To rebind
- hl.unbind - To unbind
- o.bind - To bind

`hyprctl reload` to activate settings after changes

## Swedish keyboard

How can i press grave on swedish keyboard?
I dont know what a grave is, but i think it is like this.
This is how you Toggle Quake console: SUPER + SHIFT + grave And to Move window to Quake console is:
SUPER + SHIFT + SHIFT + grave Anyway it is impossible with out rebinding some keys.
code:49 => § is the button to the left of 1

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

## Omarchy Examples

- See current bindings and descriptions:
  - omarchy menu keybindings --print
- To disable every Omarchy default binding,
  set this in ~/.config/hypr/hyprland.lua before require("default.hypr.omarchy"),
  then add only the bindings you want below:
  - omarchy_default_bindings = false
- To disable only the preinstalled app/webapp bindings, set this in the same place in ~/.config/hypr/hyprland.lua:
  - omarchy_preinstalled_bindings = false
- Add a new binding.
  xdg-terminal-exec opens the default terminal.
  - o.bind("SUPER + SHIFT + R", "SSH", "xdg-terminal-exec -e ssh your-server")
- Change an existing binding.
  o.rebind takes the same arguments as o.bind.
  - o.rebind("SUPER + SHIFT + F", "File manager", { launch = "flea" })
- Disable a default binding without replacing it.
  - hl.unbind("SUPER + SHIFT + B")

## Current keybindings

Not all.

| Hotkey                           | Action                                 | Notes     |
| -------------------------------- | -------------------------------------- | --------- |
| ALT + PRINT                      | → Screenrecording                      |           |
| ALT + SPACE                      | → typecraft.omacast                    |           |
| ALT + TAB                        | → Switch windows                       | Dont work |
| CTRL + SPACE                     | → Direct input for the terminal prefix | Test      |
| CTRL ALT + DELETE                | → Close all windows                    |           |
| CTRL ALT + TAB                   | → Focus on next monitor                |           |
| PRINT                            | → Start dictation (push-to-talk)       |           |
| PRINT                            | → Stop dictation (push-to-talk)        |           |
| SHIFT ALT + TAB                  | → Switch windows (backwards)           | Dont work |
| SUPER + §                        | → Toggle Quake console                 |           |
| SUPER + ´                        | → Shrink window left                   |           |
| SUPER + +                        | → Expand window left                   |           |
| SUPER + 0                        | → Switch to workspace 10               |           |
| SUPER + 1                        | → Switch to workspace 1                |           |
| SUPER + 2                        | → Switch to workspace 2                |           |
| SUPER + 3                        | → Switch to workspace 3                |           |
| SUPER + 4                        | → Switch to workspace 4                |           |
| SUPER + 5                        | → Switch to workspace 5                |           |
| SUPER + 6                        | → Switch to workspace 6                |           |
| SUPER + 7                        | → Switch to workspace 7                |           |
| SUPER + 8                        | → Switch to workspace 8                |           |
| SUPER + 9                        | → Switch to workspace 9                |           |
| SUPER + A                        | → Select all                           |           |
| SUPER + BACKSPACE                | → Toggle transparency on a window      |           |
| SUPER + C                        | → Universal copy                       |           |
| SUPER + DOWN                     | → Focus on below window                |           |
| SUPER + E                        | → Omafile                              |           |
| SUPER + F                        | → Full screen                          |           |
| SUPER + G                        | → Toggle window grouping               |           |
| SUPER + Home                     | → Restore window width                 |           |
| SUPER + J                        | → Toggle window split                  |           |
| SUPER + K                        | → Keybindings                          |           |
| SUPER + L                        | → Cycle workspace layout               |           |
| SUPER + LEFT                     | → Focus on left window                 |           |
| SUPER + LEFT MOUSE BUTTON        | → Move window                          |           |
| SUPER + M                        | → Minimise window to the dock          |           |
| SUPER + MINUS                    | → Monitor scaling up                   |           |
| SUPER + mouse_down               | → Scroll active workspace forward      |           |
| SUPER + mouse_up                 | → Scroll active workspace backward     |           |
| SUPER + O                        | → Pop window out (float & pin)         |           |
| SUPER + PRINT                    | → Color picker                         |           |
| SUPER + RETURN                   | → Terminal                             |           |
| SUPER + RIGHT                    | → Focus on right window                |           |
| SUPER + RIGHT MOUSE BUTTON       | → Resize window                        |           |
| SUPER + S                        | → Toggle scratchpad                    |           |
| SUPER + SPACE                    | → Omarchy menu                         |           |
| SUPER + T                        | → Toggle window floating/tiling        |           |
| SUPER + TAB                      | → Next workspace                       |           |
| SUPER + UP                       | → Focus on above window                |           |
| SUPER + V                        | → Universal paste                      |           |
| SUPER + W / SUPER + Q            | → Close window                         |           |
| SUPER + X                        | → Universal cut                        |           |
| SUPER ALT + ´                    | → Shrink window left a little          |           |
| SUPER ALT + +                    | → Expand window left a little          |           |
| SUPER ALT + 1                    | → Switch to group window 1             |           |
| SUPER ALT + 2                    | → Switch to group window 2             |           |
| SUPER ALT + 3                    | → Switch to group window 3             |           |
| SUPER ALT + 4                    | → Switch to group window 4             |           |
| SUPER ALT + 5                    | → Switch to group window 5             |           |
| SUPER ALT + DOWN                 | → Move window to group on bottom       |           |
| SUPER ALT + F                    | → Full width                           |           |
| SUPER ALT + G                    | → Move active window out of group      |           |
| SUPER ALT + Home                 | → Save window width                    |           |
| SUPER ALT + L                    | → Cycle workspace layout back          |           |
| SUPER ALT + LEFT                 | → Move window to group on left         |           |
| SUPER ALT + MINUS                | → Monitor scaling down                 |           |
| SUPER ALT + mouse_down           | → Next window in group                 |           |
| SUPER ALT + mouse_up             | → Previous window in group             |           |
| SUPER ALT + O                    | → Overview                             | ?         |
| SUPER ALT + RIGHT                | → Move window to group on right        |           |
| SUPER ALT + S                    | → Move window to scratchpad            |           |
| SUPER ALT + SPACE                | → Apps                                 |           |
| SUPER ALT + TAB                  | → Next window in group                 |           |
| SUPER ALT + UP                   | → Move window to group on top          |           |
| SUPER CTRL + ´                   | → Shrink window left a lot             |           |
| SUPER CTRL + +                   | → Expand window left a lot             |           |
| SUPER CTRL + 1                   | → Bar panel 1                          |           |
| SUPER CTRL + 2                   | → Bar panel 2                          |           |
| SUPER CTRL + 3                   | → Bar panel 3                          |           |
| SUPER CTRL + 4                   | → Bar panel 4                          |           |
| SUPER CTRL + 5                   | → Bar panel 5                          |           |
| SUPER CTRL + 6                   | → Bar panel 6                          |           |
| SUPER CTRL + 7                   | → Bar panel 7                          |           |
| SUPER CTRL + 8                   | → Bar panel 8                          |           |
| SUPER CTRL + 9                   | → Bar panel 9                          |           |
| SUPER CTRL + BACKSPACE           | → Toggle single-window square aspect   |           |
| SUPER CTRL + C                   | → Capture menu                         |           |
| SUPER CTRL + E                   | → Emojis                               |           |
| SUPER CTRL + F                   | → Tiled full screen                    |           |
| SUPER CTRL + L                   | → Lock system                          |           |
| SUPER CTRL + LEFT                | → Move grouped window focus left       |           |
| SUPER CTRL + PERIOD              | → Transcode                            |           |
| SUPER CTRL + PRINT               | → Extract text (OCR) from screenshot   |           |
| SUPER CTRL + R                   | → Set reminder                         |           |
| SUPER CTRL + RIGHT               | → Move grouped window focus right      |           |
| SUPER CTRL + TAB                 | → Former workspace                     |           |
| SUPER CTRL + V                   | → Clipboard manager                    |           |
| SUPER CTRL + Z                   | → Zoom in                              |           |
| SUPER CTRL ALT + C               | → Screenshot                           |           |
| SUPER CTRL ALT + Delete          | → Toggle laptop display mirroring      |           |
| SUPER CTRL ALT + F               | → Toggle full screen desktop           |           |
| SUPER CTRL ALT + R               | → Show reminders                       |           |
| SUPER CTRL ALT + T               | → Show time                            |           |
| SUPER CTRL ALT + Z               | → Reset zoom                           |           |
| SUPER SHIFT + §                  | → Move window to Quake console         |           |
| SUPER SHIFT + ´                  | → Expand window down                   |           |
| SUPER SHIFT + +                  | → Shrink window up                     |           |
| SUPER SHIFT + 0                  | → Move window to workspace 10          |           |
| SUPER SHIFT + 1                  | → Move window to workspace 1           |           |
| SUPER SHIFT + 2                  | → Move window to workspace 2           |           |
| SUPER SHIFT + 3                  | → Move window to workspace 3           |           |
| SUPER SHIFT + 4                  | → Move window to workspace 4           |           |
| SUPER SHIFT + 5                  | → Move window to workspace 5           |           |
| SUPER SHIFT + 6                  | → Move window to workspace 6           |           |
| SUPER SHIFT + 7                  | → Move window to workspace 7           |           |
| SUPER SHIFT + 8                  | → Move window to workspace 8           |           |
| SUPER SHIFT + 9                  | → Move window to workspace 9           |           |
| SUPER SHIFT + A                  | → ChatGPT app                          |           |
| SUPER SHIFT + DOWN               | → Swap window down                     |           |
| SUPER SHIFT + F                  | → File manager Omafile                 |           |
| SUPER SHIFT + LEFT               | → Swap window to the left              |           |
| SUPER SHIFT + MINUS              | → Passwords                            | ?         |
| SUPER SHIFT + N                  | → Editor                               |           |
| SUPER SHIFT + O                  | → Obsidian                             |           |
| SUPER SHIFT + P                  | → Google Photos                        |           |
| SUPER SHIFT + Q / XF86Calculator | → Calculator                           |           |
| SUPER SHIFT + RETURN             | → Browser                              |           |
| SUPER SHIFT + RIGHT              | → Swap window to the right             |           |
| SUPER SHIFT + S                  | → Move window to scratchpad            |           |
| SUPER SHIFT + SPACE              | → Toggle top bar                       |           |
| SUPER SHIFT + T                  | → Activity                             |           |
| SUPER SHIFT + TAB                | → Previous workspace                   |           |
| SUPER SHIFT + UP                 | → Swap window up                       |           |
| SUPER SHIFT ALT + ´              | → Expand window down a little          |           |
| SUPER SHIFT ALT + +              | → Shrink window up a little            |           |
| SUPER SHIFT ALT + 0              | → Move window silently to workspace 10 |           |
| SUPER SHIFT ALT + 1              | → Move window silently to workspace 1  |           |
| SUPER SHIFT ALT + 2              | → Move window silently to workspace 2  |           |
| SUPER SHIFT ALT + 3              | → Move window silently to workspace 3  |           |
| SUPER SHIFT ALT + 4              | → Move window silently to workspace 4  |           |
| SUPER SHIFT ALT + 5              | → Move window silently to workspace 5  |           |
| SUPER SHIFT ALT + 6              | → Move window silently to workspace 6  |           |
| SUPER SHIFT ALT + 7              | → Move window silently to workspace 7  |           |
| SUPER SHIFT ALT + 8              | → Move window silently to workspace 8  |           |
| SUPER SHIFT ALT + 9              | → Move window silently to workspace 9  |           |
| SUPER SHIFT ALT + DOWN           | → Move workspace to down monitor       |           |
| SUPER SHIFT ALT + F              | → File manager (cwd)                   |           |
| SUPER SHIFT ALT + LEFT           | → Move workspace to left monitor       |           |
| SUPER SHIFT ALT + M              | → Music TUI                            |           |
| SUPER SHIFT ALT + RIGHT          | → Move workspace to right monitor      |           |
| SUPER SHIFT ALT + TAB            | → Previous window in group             |           |
| SUPER SHIFT ALT + UP             | → Move workspace to up monitor         |           |
| SUPER SHIFT CTRL + ´             | → Expand window down a lot             |           |
| SUPER SHIFT CTRL + +             | → Shrink window up a lot               |           |
| SUPER SHIFT CTRL + DOWN          | → Move window to down monitor          |           |
| SUPER SHIFT CTRL + LEFT          | → Move window to left monitor          |           |
| SUPER SHIFT CTRL + RIGHT         | → Move window to right monitor         |           |
| SUPER SHIFT CTRL + UP            | → Move window to up monitor            |           |
| XF86TouchpadOff                  | → Disable touchpad                     |           |
| XF86TouchpadOn                   | → Enable touchpad                      |           |
| XF86TouchpadToggle               | → Toggle touchpad                      |           |
