// @ts-check
const { test, expect } = require("@playwright/test");
const { isOpenStreetMapTile } = require("./map-tiles");

test("OpenStreetMap tile servers are recognised", () => {
  for (const server of ["a", "b", "c"]) {
    expect(
      isOpenStreetMapTile(`https://${server}.tile.openstreetmap.org/3/7/4.png`),
    ).toBe(true);
  }
});

test("Hosts that only mention the tile server are not tiles", () => {
  for (const url of [
    "https://a.tile.openstreetmap.org.example.com/3/7/4.png",
    "https://example.com/a.tile.openstreetmap.org/3/7/4.png",
    "https://example.com/?next=https://a.tile.openstreetmap.org/",
    "https://www.openstreetmap.org/copyright",
  ]) {
    expect(isOpenStreetMapTile(url)).toBe(false);
  }
});
