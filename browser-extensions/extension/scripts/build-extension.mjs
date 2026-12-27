#!/usr/bin/env node
/**
 * Build Chrome and Firefox extensions from browser-extensions/extension/src.
 * Expects EXTENSION_BUILD_VERSION and EXTENSION_BUILD_ID in env (set by caller from build/version.sh).
 * Run from repo root so that paths resolve correctly; or from extension package dir (script resolves root).
 */

import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const extensionDir = path.resolve(__dirname, "..");
const candidateRoot = path.resolve(extensionDir, "../..");
const root = fs.existsSync(path.join(candidateRoot, "build/version.sh"))
  ? candidateRoot
  : process.cwd();

const EXTENSION_BUILD_VERSION = process.env.EXTENSION_BUILD_VERSION || "2.0.1";
const EXTENSION_BUILD_ID = process.env.EXTENSION_BUILD_ID || "0";

const srcDir = path.join(extensionDir, "src");
const manifestDir = path.join(srcDir, "manifest");

function deepMerge(base, override) {
  const result = { ...base };
  for (const key of Object.keys(override)) {
    if (
      key in result &&
      typeof result[key] === "object" &&
      result[key] !== null &&
      !Array.isArray(result[key]) &&
      typeof override[key] === "object" &&
      override[key] !== null &&
      !Array.isArray(override[key])
    ) {
      result[key] = deepMerge(result[key], override[key]);
    } else {
      result[key] = override[key];
    }
  }
  return result;
}

function webExt(args) {
  execFileSync("aube", ["exec", "web-ext", ...args], {
    stdio: "inherit",
    cwd: root,
  });
}

function copy(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.cpSync(from, to, { recursive: true, dereference: true });
}

function copyPngs(fromDir, toDir) {
  fs.mkdirSync(toDir, { recursive: true });
  for (const file of fs.readdirSync(fromDir)) {
    if (file.endsWith(".png")) {
      fs.copyFileSync(path.join(fromDir, file), path.join(toDir, file));
    }
  }
}

function isTestDirectory(source) {
  return path.basename(source) === "tests";
}

function buildBrowser(browser) {
  const buildDir = path.join(root, "browser-extensions", browser, "build");

  console.log(`Building ${browser} extension...`);

  if (fs.existsSync(buildDir)) {
    fs.rmSync(buildDir, { recursive: true });
  }
  fs.mkdirSync(buildDir, { recursive: true });

  const nm = path.join(extensionDir, "node_modules");
  const thirdPartyJs = path.join(buildDir, "js/lib/third-party");
  const thirdPartyCss = path.join(buildDir, "css/third-party");

  copyPngs(
    path.join(root, "images/badges/256x256"),
    path.join(buildDir, "images/badges"),
  );
  copyPngs(
    path.join(root, "images/flags/twemoji/png"),
    path.join(buildDir, "images/flags"),
  );
  copy(path.join(root, "images/logo"), path.join(buildDir, "images/logo"));

  copy(
    path.join(nm, "jquery/dist/jquery.js"),
    path.join(thirdPartyJs, "jquery/jquery-3.6.0.js"),
  );
  copy(
    path.join(nm, "leaflet/dist/leaflet.js"),
    path.join(thirdPartyJs, "leaflet/leaflet-1.3.1.js"),
  );
  copy(
    path.join(nm, "leaflet.fullscreen/Control.FullScreen.js"),
    path.join(thirdPartyJs, "leaflet-fullscreen/leaflet-fullscreen-1.1.0.js"),
  );
  copy(
    path.join(nm, "leaflet.markercluster/dist/leaflet.markercluster.js"),
    path.join(
      thirdPartyJs,
      "leaflet-markercluster/leaflet-markercluster-1.3.0.js",
    ),
  );
  copy(
    path.join(nm, "leaflet-extra-markers/dist/js/leaflet.extra-markers.min.js"),
    path.join(
      thirdPartyJs,
      "leaflet-extramarkers/leaflet-extramarkers-1.0.6.js",
    ),
  );
  copy(
    path.join(nm, "d3-voronoi/dist/d3-voronoi.js"),
    path.join(thirdPartyJs, "d3-voronoi/d3-voronoi.js"),
  );
  copy(
    path.join(nm, "leaflet-canvasicon/leaflet-canvasicon.js"),
    path.join(thirdPartyJs, "leaflet-canvasicon/leaflet-canvasicon-0.1.6.js"),
  );
  copy(
    path.join(nm, "leaflet-piechart/leaflet-piechart.js"),
    path.join(thirdPartyJs, "leaflet-piechart/leaflet-piechart-0.1.2.js"),
  );

  copy(
    path.join(nm, "leaflet/dist/leaflet.css"),
    path.join(thirdPartyCss, "leaflet/leaflet.css"),
  );
  copy(
    path.join(nm, "leaflet/dist/images"),
    path.join(thirdPartyCss, "leaflet/images"),
  );
  const extramarkersDest = path.join(thirdPartyCss, "leaflet-extramarkers");
  copy(
    path.join(
      nm,
      "leaflet-extra-markers/dist/css/leaflet.extra-markers.min.css",
    ),
    path.join(extramarkersDest, "leaflet.extra-markers.css"),
  );
  copyPngs(
    path.join(nm, "leaflet-extra-markers/dist/img"),
    path.join(extramarkersDest, "images"),
  );
  const extramarkersCssPath = path.join(
    extramarkersDest,
    "leaflet.extra-markers.css",
  );
  const cssContent = fs.readFileSync(extramarkersCssPath, "utf8");
  const extensionUrlPrefix =
    browser === "chrome"
      ? "chrome-extension://__MSG_@@extension_id__"
      : "moz-extension://__MSG_@@extension_id__";
  const basePath = `${extensionUrlPrefix}/css/third-party/leaflet-extramarkers/images`;
  const rewrittenCss = cssContent.replace(
    /url\("\.\.\/img\/([^"]+)"\)/g,
    (_, file) => `url("${basePath}/${file}")`,
  );
  fs.writeFileSync(extramarkersCssPath, rewrittenCss);
  for (const file of [
    "Control.FullScreen.css",
    "icon-fullscreen.png",
    "icon-fullscreen-2x.png",
  ]) {
    copy(
      path.join(nm, "leaflet.fullscreen", file),
      path.join(thirdPartyCss, "leaflet-fullscreen", file),
    );
  }
  for (const file of ["MarkerCluster.css", "MarkerCluster.Default.css"]) {
    copy(
      path.join(nm, "leaflet.markercluster/dist", file),
      path.join(thirdPartyCss, "leaflet-markercluster", file),
    );
  }
  fs.cpSync(path.join(srcDir, "js"), path.join(buildDir, "js"), {
    recursive: true,
    filter: (source) => !isTestDirectory(source),
  });
  copy(path.join(srcDir, "html"), path.join(buildDir, "html"));
  copy(path.join(srcDir, "css"), path.join(buildDir, "css"));
  if (fs.existsSync(path.join(srcDir, "images"))) {
    copy(path.join(srcDir, "images"), path.join(buildDir, "images"));
  }

  fs.writeFileSync(
    path.join(buildDir, "js/lib/version.js"),
    `var extensionVersion = "${EXTENSION_BUILD_VERSION}"\n`,
  );

  const baseManifest = JSON.parse(
    fs.readFileSync(path.join(manifestDir, "base.json"), "utf8"),
  );
  const overrideManifest = JSON.parse(
    fs.readFileSync(path.join(manifestDir, `${browser}.json`), "utf8"),
  );
  const manifest = deepMerge(baseManifest, overrideManifest);
  let manifestStr = JSON.stringify(manifest, null, 2);
  manifestStr = manifestStr
    .replace(/REPLACE_EXTENSION_BUILD_VERSION/g, EXTENSION_BUILD_VERSION)
    .replace(/REPLACE_EXTENSION_BUILD_ID/g, EXTENSION_BUILD_ID);
  fs.writeFileSync(path.join(buildDir, "manifest.json"), manifestStr + "\n");

  const artifactsDir = path.join(buildDir, "web-ext-artifacts");
  webExt(["build", "--source-dir", buildDir, "--artifacts-dir", artifactsDir]);
  if (browser === "firefox") {
    try {
      // Ignore third-party libraries in lint to avoid noise from their innerHTML usage.
      webExt([
        "lint",
        "--self-hosted",
        "--source-dir",
        buildDir,
        "--ignore-files",
        "js/lib/third-party/**",
      ]);
    } catch (_) {
      // lint can fail (e.g. Bus error on some platforms); build already ran
    }
  }

  const zips = fs
    .readdirSync(artifactsDir)
    .filter((f) => f.startsWith("running_challenges-") && f.endsWith(".zip"));
  for (const zip of zips) {
    if (!zip.includes(`running_challenges-${browser}`)) {
      const newName = zip.replace(
        "running_challenges-",
        `running_challenges-${browser}-`,
      );
      fs.renameSync(
        path.join(artifactsDir, zip),
        path.join(artifactsDir, newName),
      );
    }
  }

  const finalZips = fs
    .readdirSync(artifactsDir)
    .filter((f) => f.endsWith(".zip"));
  finalZips.forEach((f) => console.log(path.join(artifactsDir, f)));
}

buildBrowser("chrome");
buildBrowser("firefox");
console.log("Extension build complete.");
