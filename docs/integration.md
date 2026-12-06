# Map data and integration reference

## Two formats, one source of truth

The editor exports a UTF-8 JSON object (scene version 2). Keep this editable file as the canonical map. Compile it to viewer data (version 1) for display. The versions are independent. Generated data is replaceable; do not edit it to change the underlying map.

### Editable scene

See [scene-v2.schema.json](../schema/scene-v2.schema.json) for the machine-readable structural contract. It describes current canonical exports, not every tolerated legacy input. Cross-field geometry, floor membership, unique IDs and type-specific constraints are checked by the builder parser. See [the fictional scene](../examples/campus.scene.json) and [minimal iframe integration](../examples/index.html) for complete working examples.

Top-level fields:
- version: 2
- projection: ox, oy, s, xx, xy, yx, yy, zs (finite numeric projection parameters; s > 0 and the horizontal matrix must be invertible).
- buildings: building IDs, names, types, x/y, width/depth, rotation, floorHeight, floors, destinations and type-specific parameters.
- structures, areas, roads, trees, gates, props: named or typed outdoor geometry with IDs and positions.
- All collections are arrays. Use the editor to author valid objects rather than guessing type-specific fields.

Building floors contain level and windows, and may include exterior settings. Destinations contain id, kind (room, bathroom or stall), name and level, plus kind-specific metadata. Level 1 is ground, negative levels are basements. Detailed room polygons, stairwells and pathfinding are not part of the current export.

The parser in builder/index.html validates scenes and migrates older version-1 scenes; legacy detailed floor geometry is not retained. Preserve the original file if you need it. Prefer current version-2 exports, including all seven arrays.

### Compile and publish

Run from the repository root:
```sh
node viewer/build-map.cjs "/path/to/campus.scene.json"
node viewer/bundle-web.cjs
```

The first command writes viewer/web/map.json, the second writes viewer/index.html. Work in a local copy: the commands overwrite generated files. No npm install is needed. Deploy viewer/web/ together over HTTP or open the standalone HTML directly. Do not open the unbundled web viewer via file:// if the browser blocks fetch.

### Compiled viewer contract

- objects: array of {kind,id,name,detail}; array position is the owner index, not a permanent identifier.
- buildings: array of {owner,floors,rooms}; owner indexes objects. rooms contain id,name,level,kind,detail.
- frames: four precomputed camera views. Each has name, bounds [x,y,width,height], marks (per-object anchor coordinates), labels ([owner,text]), floor (owner -> level -> highlight shapes), stalls (owner/room-id -> position), hulls (owner -> polygon), optional floorMarks (owner/level -> position), and shapes.
- A shape is [owner,fill,geometry,opacity?,stroke?,strokeWidth?]. geometry is either an SVG path string or a flat polygon coordinate array. owner -1 indicates unowned decoration. Use opacity 1 when absent. Preserve draw order. Highlight geometry has the same path/polygon distinction. Use SVG viewBox from bounds; do not treat coordinates as latitude/longitude.
- marks, hulls and floor geometry change with the camera. On rotation redraw using the new frame and retain selected owner and floor. Search the objects by name/detail and rooms by name/detail; when selecting a room use its building owner and level. The reference viewer implements these behaviors.

For custom apps, fetch map.json from your own host, validate version and arrays, render SVG polygons/paths using DOM APIs, and insert labels via textContent rather than HTML. Use stable scene IDs for durable external references. Inspect viewer/web/viewer.js for exact behavior including room aliases, zoom, pan and selection. Viewer room edits are browser-local and do not change the original scene.

## Sharing a map

Send the scene JSON and this repository URL. Recipients can import it into the editor, compile it into a viewer, or implement their own UI. No private repository access is required. Keep confidential scenes out of public repositories and public deployments. A standalone HTML viewer contains its data and is not a privacy boundary. The MIT license applies to toolkit code, not automatically to user-authored maps.
