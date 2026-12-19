# Bitwig controller scripts

Small Bitwig Studio controller scripts. Bitwig loads them from
`~/Bitwig Studio/Controller Scripts/`. Put this folder there, or clone it there.

## Guitar Rig Builder

`GuitarRigBuilder.control.js` adds three ready-made guitar tracks, with their
plugin chains, to the open project:

| Track | Chain |
|-------|-------|
| Clean (Guitarix) | Guitarix → Spindle → Dragonfly Plate |
| Amp Capture (Ratatouille) | Ratatouille → Spindle → Dragonfly Room |
| Ambient Sky | Guitarix → Spindle → Dragonfly Hall → Surge XT Effects |

### Use

1. In Bitwig, open **Settings → Controllers**, click **Add controller**, and
   choose **Personal → Guitar Rig Builder**.
2. Press **Build** under "Build guitar tracks", either in the controller's
   settings or in the project's controller panel.

The tracks are added one device at a time, with a short pause between steps,
so give it a few seconds.

### Plugins it expects

- [Guitarix](https://github.com/brummer10/guitarix) (VST3)
- [Ratatouille](https://github.com/brummer10/Ratatouille.lv2) (CLAP)
- [Spindle Looper Plugin](https://github.com/hat-tip47/Spindle-Looper-Plugin) (CLAP)
- [Dragonfly Reverb](https://github.com/michaelwillis/dragonfly-reverb) (CLAP)
- [Surge XT](https://surge-synthesizer.github.io/) Effects (CLAP)

On the Flatpak version of Bitwig, most of these come as Flathub plugin
extensions. Add `/app/extensions/Plugins` under **Settings → Locations →
Plug-ins** so Bitwig finds them.

To change the tracks, edit the `RIGS` list at the top of the script. Each plugin
is identified by its CLAP ID or VST3 class ID.

This script hasn't been fully tested yet. If a device doesn't appear, check
that the plugin is installed and that Bitwig has scanned it.

## License

GPL-3.0-or-later. See [LICENSE](LICENSE).
