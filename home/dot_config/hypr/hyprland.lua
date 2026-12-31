-- Target: file:///home/bogge/.config/hypr/hyprland.lua
--
-- Learn how to configure Hyprland: https://wiki.hypr.land/Configuring/Start/
dofile((os.getenv("OMARCHY_PATH") or "/usr/share/omarchy") .. "/default/hypr/bootstrap.lua")
--
-- Load Omarchy defaults.
require("default.hypr.omarchy")
--
-- #region MARK: >>>
--
-- Put your personal overrides in these files. They're loaded after Omarchy's defaults.
require("hypr.autostart") -- Target: file:///home/bogge/.config/hypr/autostart.lua
require("hypr.bindings") -- Target: file:///home/bogge/.config/hypr/bindings.lua
require("hypr.input") -- Target: file:///home/bogge/.config/hypr/input.lua
require("hypr.looknfeel") -- Target: file:///home/bogge/.config/hypr/looknfeel.lua
require("hypr.monitors") -- Target: file:///home/bogge/.config/hypr/monitors.lua
require("hypr.windows") -- Target: file:///home/bogge/.config/hypr/windows.lua
--
-- Toggle config flags dynamically.
require("default.hypr.toggles")
--
-- Get config from typecraft-dev/oma-cast plugin
-- Target: file:///home/bogge/.config/hypr/omacast.lua
require("hypr.omacast")
--
-- WIP: Take control over quake console.
-- Target: file:///home/bogge/.config/hypr/qconsole.lua
require("hypr.qconsole")
--
-- WIP: Make it more like niri
-- Target: file:///home/bogge/.config/hypr/niri.lua
require("hypr.niri")
--
-- #endregion MARK: >>>
--
-- #region MARK: Omarchy Workspace Layout plugin
-- Added by the Omarchy Workspace Layout plugin: registers its Lua tiling layouts.
do
	local path = (os.getenv("XDG_CONFIG_HOME") or os.getenv("HOME") .. "/.config")
		.. "/hypr/omarchy-workspace-layout.lua"
	local file = io.open(path, "r")
	if file then
		file:close()
		dofile(path)
	end
end
-- #endregion Omarchy Workspace Layout plugin
