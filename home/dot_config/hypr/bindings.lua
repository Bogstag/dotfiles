-- ═══- Target: file:///home/bogge/.config/hypr/bindings.lua ═══════════════════════════════════════
-- ═══- Help: file:///home/bogge/.local/share/chezmoi/home/dot_config/hypr/bindings.md ═════════════
-- ═════════════════════════════════════════════════════════════════════════════════════════════════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings.lua   ════════════════════════(extends)═════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings/applications.lua    ══════════(extends)═════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings/clipboard.lua       ══════════(extends)═════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings/dictation.lua       ══════════(extends)═════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings/input-method.lua    ══════════(extends)═════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings/media.lua           ══════════(extends)═════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings/regions/global.lua  ══════════(extends)═════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings/tiling.lua          ══════════(extends)═════
-- ═══- file:///usr/share/omarchy/default/hypr/bindings/utilities.lua       ══════════(extends)═════
-- ═════════════════════════════════════════════════════════════════════════════════════════════════
--
-- >>> #region MARK: >>>
--
-- ═══- "code:49 => §" -════════════════════════════════════════════════════════════(rebinding)═════
--
o.rebind("SUPER + code:49", "Toggle Quake console", hl.dsp.workspace.toggle_special("qconsole"))
o.rebind(
	"SUPER + SHIFT + code:49",
	"Move window to Quake console",
	hl.dsp.window.move({ workspace = "special:qconsole", follow = false })
)
--
-- ═══- Scratch pad -═══════════════════════════════════════════════════════════════(rebinding)═════
-- hl.dsp.window.move({ workspace = "special:scratchpad", follow = false })
--
-- ═══- "SUPER + SHIFT + A" -═══════════════════════════════════════════════════════(rebinding)═════
--
-- Open the installed ChatGPT desktop app instead of the default web app.
o.rebind("SUPER + SHIFT + A", "ChatGPT app", { launch = "chatgpt" })
--
-- ═══- "SUPER + E" -═══════════════════════════════════════════════════════════════(rebinding)═════
--
-- Open Omafile more windows like binding
o.bind("SUPER + E", "Omafile", "omarchy-shell shell toggle xyzlab.omafile '{}'")
--
-- ═══- "SUPER + SHIFT + F" -═══════════════════════════════════════════════════════(rebinding)═════
--
-- Rebind the new file to the default keybinding, so when im pressing wrong combo it still works.
o.rebind("SUPER + SHIFT + F", "File manager Omafile", "omarchy-shell shell toggle xyzlab.omafile '{}'")
--
-- ═══- Dictation keys -═══════════════════════════════════════════════════════════════(unbind)═════
--
-- Remove the annoying push to talk that activates on envery {} \ @ $ character.
hl.unbind("ALT + Alt_R")
hl.unbind("ISO_Level3_Shift")
--
-- TODO: remove this config: Repurpose Print Screen for dictation
-- hl.unbind("PRINT")
-- o.bind_hold(
-- 	"PRINT",
-- 	"Start dictation (push-to-talk)",
-- 	"omarchy-dictation start",
-- 	"Stop dictation (push-to-talk)",
-- 	"omarchy-dictation stop",
-- 	{ ignore_mods = true }
-- )
--
-- >>> #endregion >>>
--
-- >>> #region MARK: Plugins
--
-- ═══- typecraft-dev/oma-cast plugin -════════════════════════════════════════════════(plugin)═════
-- New binding in file below.
-- file:///home/bogge/.config/hypr/omacast.lua
hl.unbind("ALT + SPACE")
--
-- ═══- omari and switcher plugin -════════════════════════════════════════════════════(plugin)═════
--
-- TODO: remove this config: Gesture collides with Omarchy gesture.
-- Giving a Error: "Gesture will be overshadowed by previous gesture"
-- hl.gesture({
-- 	fingers = 4,
-- 	direction = "down",
-- 	action = "unset",
-- })
--
-- >>> #endregion >>>
--
