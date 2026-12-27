// @ts-check

const OPENSTREETMAP_TILE_HOST = /^[abc]\.tile\.openstreetmap\.org$/;

const ONE_PX_TRANSPARENT_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

/** @param {string} url */
function isOpenStreetMapTile(url) {
  return OPENSTREETMAP_TILE_HOST.test(new URL(url).hostname);
}

/** @param {import("@playwright/test").Route} route */
function fulfilWithBlankTile(route) {
  return route.fulfill({
    status: 200,
    contentType: "image/png",
    body: ONE_PX_TRANSPARENT_PNG,
  });
}

module.exports = { isOpenStreetMapTile, fulfilWithBlankTile };
