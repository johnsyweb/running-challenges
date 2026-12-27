// Leaflet plugins must extend the same Leaflet as the extension's own code,
// which is the global L, rather than bundling a second copy.
export const leafletFromGlobal = {
  name: "leaflet-from-global",
  setup(build) {
    build.onResolve({ filter: /^leaflet$/ }, () => ({
      path: "leaflet",
      namespace: "leaflet-from-global",
    }));
    build.onLoad({ filter: /.*/, namespace: "leaflet-from-global" }, () => ({
      contents: "module.exports = window.L;",
    }));
  },
};
