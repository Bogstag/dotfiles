# Application shortcuts (*.desktop)

- `/usr/share/applications` - System
- `/usr/share/omarchy/applications` - Omarchy
- `/usr/share/omarchy/config/autostart` - Omarchy
- `/usr/share/omarchy/default/applications` - Omarchy Default
- `~/.local/share/applications` - User

## Commmands

Refresh after added *.desktop

```sh
# Build cache database of MIME types handled by desktop files.
update-desktop-database "$HOME/.local/share/applications" 2>/dev/null || true
```
