# Third-party libraries

The following third-party libraries have been used in this extension (this
information exists in under each [third-party library folder](https://github.com/fraz3alpha/running-challenges/tree/master/js/lib/third-party),
but is summarised here for ease of use):

- jquery v3.8.0 — from npm (`browser-extensions/extension`); extension and website build copy from `node_modules/jquery/dist` (no vendored copy).
- leaflet v1.9.4 — from npm (`browser-extensions/extension`); extension and website build copy from `node_modules/leaflet/dist` (JS, CSS, images; no vendored copy).
- d3-voronoi v1.1.4 — from npm (`browser-extensions/extension`); extension and website build copy from `node_modules/d3-voronoi/dist` (no vendored copy).

The LeafletJS library is extensible. The following are from npm (`browser-extensions/extension`); the extension build copies them from `node_modules` (no vendored copy), and the website build copies leaflet.fullscreen too:

- leaflet-extra-markers v1.2.2 (JS + CSS/images; CSS URL rewrite in extension build)
- leaflet.fullscreen v5.3.3 (JS + CSS from `dist`; the CSS inlines its icons as SVG)
- leaflet.markercluster v2.0.0 (`dist/leaflet.markercluster-global.js` for Leaflet's global `L`, plus `MarkerCluster.Default.css`)

- leaflet-canvasicon v0.1.6 — from npm; extension and website build copy from `node_modules/leaflet-canvasicon`.
- leaflet-piechart v0.1.3 — from GitHub (sashakavun/leaflet-piechart#29fcbb6be4c5e303cf3d0b94ea95997549afffa9); extension and website build copy from `node_modules/leaflet-piechart`.

Third-party CSS (Leaflet, leaflet-extramarkers, etc.) is copied from npm in the
extension build; extension URL rewriting for assets is done in the build script.
