# Integrating a supplied campus map

Read README.md, docs/integration.md and schema/scene-v2.schema.json first. The schema is structural; the compiler parser is authoritative for semantic validation. See examples/campus.scene.json and examples/index.html for a fictional working example. The user's supplied version-2 scene JSON is the map's source of truth. Do not invent buildings, room names, floor numbers or coordinates. Keep it in the user's project, never publish it to this toolkit.

Use Node.js 22+ and run:
```sh
node viewer/build-map.cjs "/path/to/campus.scene.json"
node viewer/bundle-web.cjs
```

For a straightforward integration, embed the standalone viewer or deploy viewer/web/ as a static directory. For a custom UI, consume viewer/web/map.json and use viewer/web/viewer.js as a reference for search, floor selection, rendering and camera changes. Keep object indices tied to the generated map; do not confuse them with stable scene IDs. Test with the user's scene and report any import errors rather than silently dropping data. No detailed interior floor plan or route graph is provided. Do not send the scene to external services without authorization. Browser-delivered data is visible to recipients.

Run node tests/smoke.cjs after changes to the compiler or builder.
