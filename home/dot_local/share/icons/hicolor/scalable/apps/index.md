# Application SVG Icons

Path to user icons: `~/.local/share/icons` Path to system icons: `/usr/share/icons` Path to Omarchy icons: `~/.local/state/omarchy/current/icons`you

This is the application icons in use on this computer. `~/.local/share/icons/hicolor/scalable/apps`

I add the svg icons i use here, they are not symlinked. Most of the icons come from Omarchy and this folder: `~/.local/state/omarchy/current/icons`

The Omarchy icons is coloredby the theme, the original templates is located here:

- `/usr/share/omarchy/icons/arcade`
- `/usr/share/omarchy/icons/papercraft`

Non SVG icons is located in the other folders, start searching in this folder: `~/.local/share/icons/hicolor/256x256/apps`

## Correct way to add icons

Refresh after added icons

```sh
gtk-update-icon-cache --quiet "$HOME/.local/share/icons/hicolor" 2>/dev/null || true
```

## Usage

I use them in *.desktop files. If i add i icon here i can set just the name in the file.

For example the btop.desktop for btop++. It uses:

```ìni
# Not complete file
[Desktop Entry]
Name=btop++
Icon=btop
Exec=btop
```

And the logo is here: `~/.local/share/icons/hicolor/scalable/apps/btop.svg`
