# Campus Map Builder

Create a campus map in a browser, export it as portable JSON, and integrate it into another website or app. The editor, compiler and reference viewer are independent of any specific campus.

## Start here

- [Read the builder guide](https://bivid.site/campus-map-builder/), with setup and integration instructions.
- [Explore the fictional interactive example](https://bivid.site/campus-map-builder/example/).
- Fork or clone this repository, or choose **Code → Download ZIP**. Open `builder/index.html` in a browser to use the builder.

The builder starts blank on a fresh browser profile. Use Build to add objects or load the fictional example, Properties to edit a selection, Find to search destinations, and Files to open, drop or create a map. Download JSON is always available. Undo and redo retain up to 50 scene changes in the current session; they do not change browser-local defaults. Add buildings and scenery using Map tools, then assign named rooms, bathrooms and stalls to floors using Building destinations. Click **Download scene JSON** when finished.

**The JSON file is the map.** Share that file and a link to this repository with whoever will integrate it. They do not need the editor, your repository, a screenshot, or a bundled HTML file. A map contains geometry and directory data, not executable search or rendering code.

## I received a map file. How do I use it?

With Node.js 22 or newer installed, run from the repository root:

```sh
node viewer/build-map.cjs /path/to/campus.scene.json
node viewer/bundle-web.cjs
```

On Windows, quote paths containing spaces. Without a path, the compiler reads `viewer/campus.scene.json`, which is deliberately blank in this repository.

- **Standalone viewer:** open or distribute `viewer/index.html`. This file contains its map, CSS and JavaScript and works offline.
- **Web viewer:** deploy the entire `viewer/web/` directory to your own static host. It loads `map.json` from the same directory.
- **Embed:** host the standalone viewer and use an iframe, e.g. `<iframe src="/campus/index.html" title="Campus map" style="width:100%;height:70vh;border:0"></iframe>`.
- **Custom app:** compile the supplied scene to `viewer/web/map.json` and implement your own renderer, directory search and floor selection. Follow [the data and integration reference](docs/integration.md), using `viewer/web/viewer.js` as the working reference.

For an automated coding agent, start with [AGENTS.md](AGENTS.md) and [the integration reference](docs/integration.md).

## What is included

| Path | Role |
| --- | --- |
| `builder/index.html` | Browser-based editor with import and export |
| `viewer/campus.scene.json` | Blank version-2 scene template |
| `viewer/build-map.cjs` | Scene-to-renderable-JSON compiler |
| `viewer/bundle-web.cjs` | Standalone HTML bundler |
| `viewer/web/` | Reference viewer and blank compiled data |
| `viewer/index.html` | Blank standalone reference viewer |
| `docs/integration.md` | Map format and integration guidance |
| `schema/scene-v2.schema.json` | Machine-readable structural schema for current exports |
| `examples/` | Fictional scene, generated viewer and minimal iframe integration |
| `tests/smoke.cjs` | Headless compiler and bundle smoke test |

Run `node tests/smoke.cjs` from the root to exercise the blank and synthetic sample scenes without overwriting your own map files.

This is a schematic campus map, not a GPS/GIS or turn-by-turn routing system. Destinations belong to building floors; detailed interior floor-plan geometry is intentionally not part of the current exported scene.

## Privacy and distribution

Keep real campus scene files and generated outputs in the map owner's own project. Do not commit private maps into this public toolkit. A viewer delivered to a browser exposes its embedded or downloaded data to recipients; client-side search is not access control. Review the scene before sharing.

Project guide: https://bivid.site/campus-map-builder/

License: MIT. Map data supplied by users is separate from the toolkit license.
