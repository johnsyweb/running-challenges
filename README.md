# Running Challenges

A browser extension to allow you to complete challenges with your parkrun results.

[![Extension Builder](https://github.com/fraz3alpha/running-challenges/actions/workflows/build-extension.yml/badge.svg)](https://github.com/fraz3alpha/running-challenges/actions/workflows/build-extension.yml)
[![Licence: MIT for code, CC BY-NC-ND 4.0 for media](https://img.shields.io/badge/licence-MIT%20code%20%7C%20CC%20BY--NC--ND%204.0%20media-blue.svg)](#licence)
[![Chrome Web Store version](https://img.shields.io/chrome-web-store/v/kdapmdimgdebpgolimjnmcdlkbkddoif?label=chrome%20web%20store)](https://chrome.google.com/webstore/detail/running-challenges/kdapmdimgdebpgolimjnmcdlkbkddoif)
[![Firefox Add-ons version](https://img.shields.io/amo/v/running-challenges?label=firefox%20add-ons)](https://addons.mozilla.org/en-GB/firefox/addon/running-challenges/)

The extension adds extra information to your parkrun results page to describe
progress towards various challenges, including 'Alphabeteer' (running a parkrun
starting with every letter of the alphabet), 'Tourist' (running 20 or more
different parkruns), and many more. It also awards volunteer badges and shows
additional stats such as your p-index and wilson-index, so there is something
new to aim for whether you run, jog, walk, or volunteer.

## Getting started

### Browser extension (Chrome or Firefox on desktop)

1. Install Running Challenges from the
   [Chrome Web Store](https://chrome.google.com/webstore/detail/running-challenges/kdapmdimgdebpgolimjnmcdlkbkddoif)
   or [Firefox Add-ons](https://addons.mozilla.org/en-GB/firefox/addon/running-challenges/).
1. Open your parkrun results page, for example
   `https://www.parkrun.com.au/parkrunner/<your athlete number>/all/`.
   Your badges, flags, challenges, and stats appear above the results table.
1. Optionally, set your home parkrun in the extension's options to unlock
   distance-based stats and maps.

### Userscript (iPhone, iPad, or any browser with a userscript manager)

Use the userscript if you can't install the extension, for example in Safari
on an iPhone or iPad. It runs the same code as the extension.

1. Install a userscript manager for your device:
   - **Chrome (desktop):** [Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo),
     [Violentmonkey](https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag),
     or [Stay](https://chromewebstore.google.com/detail/stay-for-browser/hpbebebpjajeiadiakgckpahmhkbkpoa)
   - **Firefox (desktop):** [Tampermonkey](https://addons.mozilla.org/en-GB/firefox/addon/tampermonkey/)
     or [Violentmonkey](https://addons.mozilla.org/en-GB/firefox/addon/violentmonkey/)
   - **iPhone or iPad (Safari):** [Userscripts](https://apps.apple.com/app/userscripts/id1463298887)
     or [Stay](https://apps.apple.com/app/stay-for-safari/id1591620171) from the App Store
1. With the manager installed, open
   [`website/assets/js/running-challenges.user.js`](website/assets/js/running-challenges.user.js?raw=true)
   and confirm when your manager prompts you to add it. GitHub serves the raw
   file from that link, which your manager recognises as a userscript.

   If you have cloned this repository, run `mise run install-userscript`
   instead. It builds the userscript from your checkout and opens it so your
   manager offers to install it.

1. Open your parkrun results page, for example
   `https://www.parkrun.com.au/parkrunner/<your athlete number>/all/`.
   The userscript works out your athlete number and home parkrun (your most
   frequently visited event) from the page.

The [Get Started guide](https://running-challenges.co.uk/getstarted/) has
step-by-step instructions, with screenshots, for each browser.

## Help

- Read the [FAQs](https://running-challenges.co.uk/faq/) and the
  [Get Started guide](https://running-challenges.co.uk/getstarted/).
- Report bugs or request features in
  [GitHub issues](https://github.com/johnsyweb/running-challenges/issues).
- For detailed feedback, configuration help, or debugging, email
  [teamtcmakers@gmail.com](mailto:teamtcmakers@gmail.com).

Running Challenges is not official and is not affiliated with parkrun.

## Maintainers

Running Challenges is created and maintained by
[Andy Taylor](https://github.com/fraz3alpha),
[Laura Cowen](https://github.com/lauracowen), and
[Pete Johns](https://github.com/johnsyweb), with help from
[contributors](https://github.com/fraz3alpha/running-challenges/graphs/contributors)
across the parkrun community.

## Development status

Maintained. The current version is 2.0.1 (see `build/version.sh`), published to
the Chrome Web Store and Firefox Add-ons, and available as a userscript in
this repository.

## Local development

### Development scripts

This repository includes a `script/` directory that follows GitHub's [scripts-to-rule-them-all](https://github.com/github/scripts-to-rule-them-all) pattern.
These scripts are the preferred way to bootstrap the project, run tests, and quickly see changes in the browser extensions.

- `./script/bootstrap`  
  Installs core tooling (via `mise`) and JavaScript dependencies (via [aube](https://aube.en.dev/)); see `build/README.md` for build-time details.

- `./script/setup`  
  Runs `script/bootstrap`, then builds both the Chrome and Firefox extensions via the Node build script.

- `./script/update`  
  Rebuilds both extensions (after bootstrap), and is safe to run after pulling new changes.

- `./script/server [PARKRUN_URL]`  
  Runs `script/bootstrap`, then `mise run preview` to open both extensions in Chrome and Firefox (see [Previewing the extensions](#previewing-the-extensions)).
  - If `PARKRUN_URL` is provided as the first argument, that URL is opened.
  - If no argument is given, the `PARKRUN_URL` environment variable is used if set.
  - If neither is provided, it defaults to `https://www.parkrun.com.au/parkrunner/1001388/all/`.

- `./script/server-website [PORT]`  
  Builds the website assets and runs the local Jekyll site via Docker (`build/website/build-local-and-run.sh`). If `PORT` is provided, it overrides the `JEKYLL_PORT` environment variable for that run (default 4000).

- `./script/test`  
  Runs the JavaScript unit tests with coverage via the `running-challenges-tests` workspace package (`browser-extensions/extension/src/js/tests`), then installs Playwright's Chromium and runs the Playwright UI tests in `browser-extensions/extension/src/js/tests/ui-test` (Chrome extension loaded via `@playwright/test`) against `parkrun.org.uk`. To test every country, as CI does, run `aube --filter running-challenges-chrome-ui-testing run test`; add `--project=<domain>` to test just one.

- `./script/cibuild`  
  Wrapper suitable for CI servers; currently runs `script/test`.

- `./script/audit`  
  Checks the JavaScript dependencies for known vulnerabilities of moderate severity or above with `aube audit`, ignoring advisories that have no fix yet.

- `./script/update-screenshots`  
  Captures website screenshots from the live parkrun site with the Chrome extension loaded. Requires the extension to be built (`./script/update`). Screenshots are defined in `browser-extensions/extension/src/js/tests/ui-test/screenshots.yml`.

### Tool versions with mise

To ensure consistent tool versions between local development and CI, this repository uses [`mise`](https://mise.jdx.dev/):

- Tool versions are defined in `mise.toml` (for example, Node.js 20, aube, and Ruby 3.4).
- On a local machine, install [mise](https://mise.jdx.dev/) if you do not have it, then from the repository root run `./script/bootstrap`. Bootstrap runs `mise install` to install the toolchain (Node.js, aube, Ruby) from `mise.toml`, then `aube install` for extension build dependencies (such as `web-ext`).
- Run one-off commands with the same toolchain using `mise exec`, for example `mise exec -- aube --version`.
- In GitHub Actions, the [`jdx/mise-action`](https://github.com/jdx/mise-action) workflow step reads `mise.toml` and installs the same tool versions; extension jobs then run `aube ci`.
- To verify the Jekyll website builds and runs (e.g. after upgrading Ruby), run `./script/server-website`.

### Building the browser extensions

The bulk of the code that is common to the Chrome and Firefox extensions lives
in the `browser-extensions/extension/src` directory, and is supplemented by additional
browser-specific files and libraries from either `browser-extensions/chrome` or
`browser-extensions/firefox` when the extension is built.

Most of the images live in the top-level directory `images` so that they are
shared between the extensions and the website, they are also copied into the
extension when a build occurs.

Mozilla provide a small tool, [`web-ext`](https://developer.mozilla.org/en-US/Add-ons/WebExtensions/Getting_started_with_web-ext),
to package and lint check Firefox browser extensions, which is used for
packaging both the Chrome and Firefox extensions. The lint checking is of
limited use for Chrome, but is still run for reference. `./script/bootstrap`
installs it as a workspace dependency.

The recommended way to build is:

```
./script/setup
```

or, after bootstrapping, `./script/update`. You can also build just the
extensions with:

```
mise run build-extension
```

Third-party libraries (jQuery, Leaflet, and plugins) are installed as npm
packages and copied into the build; the build script uses the extension
package’s `node_modules`. leaflet-extra-markers is published only as ES
modules, so the build bundles it with esbuild into a script that adds it to
Leaflet’s global `L`. This produces unpacked and packaged builds in
`browser-extensions/chrome/build` and `browser-extensions/firefox/build`
(including `web-ext-artifacts` with the `.zip` packages).

To build the userscript, run `mise run build-userscript`. It is written to
`website/assets/js/running-challenges.user.js`. The userscript can't bundle
images, so it loads badges, flags and the logo from the `images` directory on
this repository's `master` branch through [jsDelivr](https://www.jsdelivr.com/).
New images reach userscript users once they are merged to `master`.

To try your build, run `mise run install-userscript`. It builds the
userscript, serves it at `http://127.0.0.1:8642/running-challenges.user.js`,
and opens that address in your default browser so your userscript manager
offers to install it. Press Ctrl+C to stop the server once it is installed.

### Previewing the extensions

These tasks build the extensions, then use `web-ext run` to open a parkrun
results page in a temporary browser profile with your build loaded:

- `mise run preview-chrome [PARKRUN_URL]` opens Chrome.
- `mise run preview-firefox [PARKRUN_URL]` opens Firefox.
- `mise run preview [PARKRUN_URL]` opens both at the same time.

Each opens `PARKRUN_URL` if you give one, otherwise the `PARKRUN_URL`
environment variable, otherwise
`https://www.parkrun.com.au/parkrunner/1001388/all/`. The extension reloads
when its build changes, so run `mise run build-extension` in another terminal
to see your latest changes. Press Ctrl+C to close the browsers.

Your build of the extension is not signed, so Firefox does not allow you to install it directly from your built file.
Instead, for testing purposes, you have to install it as a [temporary installation in Firefox](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/) (it automatically deletes itself when you quit Firefox).
In Chrome, go to `chrome://extensions`, enable developer mode, and load the unpacked build.

### Website

The `website` folder contains a Jekyll-based website. You can build and serve the website
locally for testing by running a bash script (Linux and Mac only).

1. From the root of the project, run the bash script:

   `./build/website/build-local-and-run.sh`

   If you have other Jekyll sites running in Docker containers, you can specify a port mapping
   when you run the script (eg to expose port 4002 instead of the default 4000):

   `JEKYLL_PORT=4002 ./build/website/build-local-and-run.sh`

1. In a web browser, open the locally-hosted website:

   `http://localhost:4002/`

   Any changes you make to pages of the website should automatically get picked up when you refresh (F5) the page.

1. To stop the local website running, press CTRL+C in the terminal.

You might find you need to update the `Gemfile.lock` file occasionally.

#### Updating Ruby dependencies

Renovate automatically creates pull requests for outdated Ruby dependencies (see [Dependency management](#dependency-management)).

If you need to update manually, run from the `website` directory:

```bash
cd website
bundle update
git add Gemfile.lock
git commit -m "chore: update Ruby dependencies"
```

If you prefer Docker:

```bash
cd website
docker run -it -v `pwd`:/tmp/website-data jekyll/jekyll bash
```

Then inside the container:

```bash
bundle update
```

### Automated builds

This repository uses GitHub Actions for continuous integration and deployment:

- **Production website** (`.github/workflows/build-website.yml`): on push to `master`, or run manually, builds and deploys the main website to the `gh-pages` branch.
- **Staging website** (`.github/workflows/build-staging-website.yml`): on push to any branch except `master`, `gh-pages`, or `gh-pages-staging`, or run manually, builds and deploys a staging version to `staging.running-challenges.co.uk`.
- **Extension Builder** (`.github/workflows/build-extension.yml`): on push to `master`, on pull requests, and when aube-lock starts it after a lockfile commit, runs the unit tests and builds the Chrome and Firefox packages. As soon as the packages are built, it runs the Playwright UI tests against each supported parkrun country, split across five jobs, and uploads the `.zip` packages as workflow artefacts. Its `ci` job passes only when the test, build and UI test jobs pass, so branch protection needs just that one check. The job that publishes releases runs only in [fraz3alpha/running-challenges](https://github.com/fraz3alpha/running-challenges), the only repository that publishes the extension.
- **CodeQL** (`.github/workflows/codeql-analysis.yml`): on push to `master`, pull requests against `master`, and weekly, runs CodeQL security analysis.
- **aube-lock** (`.github/workflows/aube-lock.yml`): on pushes to Renovate branches, regenerates `aube-lock.yaml`, runs `./script/cibuild`, publishes the `renovate-verify` check, and starts the Extension Builder on any lockfile commit so `ci` runs there.
- **aube-audit** (`.github/workflows/aube-audit.yml`): every Monday morning (Melbourne time), or run manually, runs the same check as `./script/audit`.

### Dependency management

[Renovate](https://docs.renovatebot.com/) keeps dependencies up to date using the shared [johnsyweb/renovate-config](https://github.com/johnsyweb/renovate-config) preset, configured in `.github/renovate.json`:

- **GitHub Actions**: all workflow actions, pinned to commit digests.
- **aube (JavaScript)**: extension, unit-test, and Playwright UI-test workspace packages (root `aube-lock.yaml`), plus aube itself.
- **mise**: the tool versions in `mise.toml`.
- **Ruby/Bundler**: Jekyll and other Ruby gems.

Renovate waits seven days after each release, uses `chore(deps):` commit messages, and merges its pull requests automatically once every check and status is green, including the required `ci` and `renovate-verify`. On Renovate branches, `.github/workflows/aube-lock.yml` regenerates `aube-lock.yaml`, runs `./script/cibuild`, and publishes `renovate-verify`; when it commits a new lockfile, it starts the Extension Builder on that commit so `ci` reflects the final code. See [ADR 0002](docs/adr/0002-renovate-for-dependency-updates.md) for the reasoning.

To update dependencies manually:

- **GitHub Actions**: edit workflow files in `.github/workflows/`
- **aube**: run `aube update` at the repository root (or `aube --filter running-challenges-tests update` for test dependencies only)
- **Ruby**: run `bundle update` in the `website/` directory

### Further documentation

Additional documentation lives in README files in subfolders:

- `build/README.md` — build-time dependencies.
- `browser-extensions/extension/src/README.md` — example parkrunner pages to help with manual testing.
- `browser-extensions/extension/src/js/README.md` — unit and automated browser testing for the extension.
- `browser-extensions/extension/src/js/tests/ui-test/README.md` — Playwright-based UI testing notes.
- `browser-extensions/extension/src/css/README.md` — notes on custom CSS for the extension.
- `docs/adr/` — architecture decision records, such as the moves to aube and Renovate.
- `docs/plan-third-party-css.md` — plan for managing third-party CSS.
- `images/README.md` — general image guidelines.
- `images/badges/README.md` — challenge badge image generation and star overlays.
- `images/flags/README.md` — adding and attributing new country flags.
- `images/logo/README.md` — logo and store image sources.
- `js/lib/third-party/README.md` — overview of third-party JavaScript and CSS libraries used by the project.

## Contributing

Open a pull request against `master`. Before pushing, run `./script/test` and
make sure the Extension Builder workflow passes. Commit messages follow
[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
(for example `feat(extension): …`, `fix(ci): …`, `chore: …`).

### Adding a new volunteer role

Occasionally parkrun create a new volunteer role, for example the "Car Park Marshall",
which needs to be added in. By default the extension won't pick up these unknown
roles, and they will need adding in a few places:

- Add the name of the role, and any known translations to `browser-extensions/extension/src/js/lib/i18n.js`,
  putting an entry in at least the `default` section.
- Add the `name` and a suitable `shortname` to the `generate_volunteer_challenge_data()`
  function in `browser-extensions/extension/src/js/lib/challenges.js`
- Create the new badge as a layer in `images/badges/256x256/badges.xcf`, and export
  it as a `.png` file.
- Follow the instructions in `images/badges/README.md` to generate the star badges.
- Update `website/_data/badges.yml` with a section for the additional role

### Adding a new country

It is impossible to add a new country until the new website is made live, and there are events on the map.

- Find the website URLs for the 2 pages the extension modifies. They seem to follow the English spelling these days, and are only available through the 'parkrunner' URLs, that replaced the older 'athlete' based ones:
  - "_://www.parkrun.org.uk/parkrunner/_/all/"
  - "_://www.parkrun.org.uk/parkrunner/_/"
    Each of these needs to be added to the `manifest.json` file for all the supported browsers.
- Look in the volunteer rosters and attempt to find the translations to add to the `i18n.js` (internationalisation) file - unless it has changed, look at https://www.parkrun.org.uk/parkrunner/88720/, as they have done nearly everything.
- Add the ISO code for the country to the flag map in `challenges.js`, keeping countries in alphabetical order with "World" last.
- Add the ISO code to the list of flags for the website under the `flags.yml` data file.
- Get the flag from https://emojipedia.org/twitter/twemoji-2.6/ as described in the flags README.
- Add the country code and country name to `background.js`
- Update `browser-extensions/extension/src/js/tests/ui-test/update.sh` with the new parkrun domain, and run the script to pull in new test files
- Add the new domain to `browser-extensions/extension/src/js/tests/ui-test/countries.js`, so the UI tests run against it

## Releasing

### Version numbers

Versions follow the format `<major>.<minor>.<patch>.<build-number>`, where the
first three parts come from `build/version.sh` and the build number is the
GitHub Actions run number:

- **Major**: something big has changed in the way the extension works.
- **Minor**: a new challenge, stat, or badge has been added, or there has been a significant addition to the way the data is displayed on the webpage.
- **Patch**: bug fixes or minor rendering changes.
- **Build number**: the GitHub Actions build that generated the release.

### Releasing a new version

1. When everything has been tested and merged into `master`, tag `master` with the
   version in `build/version.sh`:

   ```
   git tag v2.0.1
   git push origin v2.0.1
   ```

1. The Extension Builder workflow only creates a draft GitHub release when it runs for a `v*` tag, and its triggers (pushes to `master` and pull requests) don't include tag pushes.
   Download the Chrome and Firefox `.zip` packages from the artefacts of the
   [workflow run](https://github.com/fraz3alpha/running-challenges/actions/workflows/build-extension.yml)
   for the tagged commit, and attach them to a
   [release](https://github.com/fraz3alpha/running-challenges/releases) for the tag,
   with any release notes (which can form the basis of the blog post).
1. Test the zips in Chrome and Firefox to check they load and don't give any errors - load a couple of profiles and if you have added some new countries or badges, check those.
   - In Firefox, go to `about:debugging` and load a temporary add-on
   - In Chrome, go to `chrome://extensions` and load an unpacked extension
1. Go to the [Chrome webstore](https://chrome.google.com/webstore/developer/dashboard) and upload the new version.
1. Go to the [Mozilla Add-ons site](https://addons.mozilla.org/en-GB/firefox/) and upload the new version. Make sure to check that it is compatible with Android, this is unchecked by default. Add the release notes when asked.
1. Complete the release by creating a PR to include:
   - Prepare for the next release by updating the version string in `build/version.sh`
     to the next appropriate number (this can always be changed later)
   - Add a blog post in `website/_posts` - just copy the last release and change
     the pertinent bits.
   - Rebuild the userscript so the website serves the new version.

## Security

See [`SECURITY.md`](SECURITY.md) for how to report a vulnerability. CodeQL
analysis and a weekly `aube audit` run on this repository, and Renovate keeps
dependencies up to date.

## Licence

Running Challenges has two licences, both set out in [`LICENSE`](LICENSE):

- **Source code** is licensed under the [MIT License](https://spdx.org/licenses/MIT.html).
- **Text, images, and other media**, such as the badge images in the extension
  and the blog posts on the website, are licensed under
  [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)
  (Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International).

Third-party libraries and media, such as Leaflet and the flag icons, keep their
own licences, which are attributed in their sub-directories. The
[licence page](https://running-challenges.co.uk/licence/) explains how the
maintainers would like the code and media to be reused, and how to ask for
permissions beyond these licences.
