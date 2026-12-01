## What changed

- **Fixed:** apps opened from aGoldenHub no longer receive aGoldenHub's own file location. Before, an app opened this way could take aGoldenHub's file for its own: its Danger zone showed aGoldenHub's file, and its Uninstall or self-update could have acted on that file instead of its own. Every app now checks which file is really its own.

No new internet connections.
