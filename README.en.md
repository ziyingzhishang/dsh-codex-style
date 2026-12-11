English | [中文](./README.md)

# dsh-codex-style · A Codex-style look for DeepSeek Harness

[![npm](https://img.shields.io/npm/v/@ziyingzhishang/dsh-codex-style.svg)](https://www.npmjs.com/package/@ziyingzhishang/dsh-codex-style)
[![license](https://img.shields.io/npm/l/@ziyingzhishang/dsh-codex-style.svg)](./LICENSE)
[![DSH](https://img.shields.io/badge/DeepSeek%20Harness-0.2.x-1f6feb)](https://github.com/deepseek-ai)
[![changelog](https://img.shields.io/badge/changelog-1.15.5-informational)](./CHANGELOG.md)

A **DeepSeek Harness (DSH) UI theme plugin**: swaps the default interface for a restrained, clean Codex-like warm look — a rice-paper canvas, white cards, hairline warm borders, a left icon rail, plus a four-tab appearance settings page where every change applies instantly.

Installing it only changes the look, not the behavior: **all conversations, tools and shortcuts stay exactly the same**, and you can revert to native with one click at any time.

![The DSH conversation view with the Codex-style theme: rice-paper background, white input card, coral send button](https://raw.githubusercontent.com/ziyingzhishang/dsh-codex-style/main/docs/assets/screenshot-light.png)

## Why install it

- **Easy on the eyes**: the whole color system is derived in OKLCH space, with light and dark themes tuned independently — not just a background swap.
- **Style without config**: palette / typography / interface / data all live inside DSH settings; no config files to edit, and changes apply instantly with no refresh or restart.
- **Can't break the UI**: layout rules hang off structural signatures of the host DOM; when a DSH upgrade mismatches them, the plugin **falls back entirely to the native layout** — no half-styled broken states.
- **No regret**: every section resets to defaults independently, settings export to JSON, and uninstalling keeps your settings (they live on your machine).

## See it in action

Palette page: 8 palettes + 4 accent colors (or type any hex), with background temperature, sidebar depth and contrast each adjustable on their own.

![Codex-style appearance settings page: the Palette tab with eight palette cards — Paper, Amber Paper, Moss, Mint, Slate, Graphite, Indigo, Native — each showing light and dark variants side by side, with accent color, background temperature, sidebar depth and contrast below](https://raw.githubusercontent.com/ziyingzhishang/dsh-codex-style/main/docs/assets/settings.png)

One-click palette switching (Paper → Slate → Moss → Graphite → back to Paper), with the settings page and main view re-coloring together:

![Animated demo of palette switching](https://raw.githubusercontent.com/ziyingzhishang/dsh-codex-style/main/docs/assets/palette-demo.gif)

The Graphite palette in dark mode: the base drops to low contrast while text and code blocks are re-balanced; the accent color stays put.

![The Graphite palette with the dark theme: dark gray canvas, dark input card, coral send button](https://raw.githubusercontent.com/ziyingzhishang/dsh-codex-style/main/docs/assets/screenshot-dark.png)

## Install

**In DSH (recommended — works for desktop and web)**

1. Open DSH and go to the **Plugins** page in the left sidebar;
2. Click **Add plugin**, enter the package name `@ziyingzhishang/dsh-codex-style`, and click **Install**;
3. When it finishes, click **Enable now** (or toggle the plugin on in the Bundles page);
4. If it asks for a restart, refresh the page (⌘R) or restart the DSH desktop app.

**From the command line (equivalent, good for automation)**

```bash
dsh plugin --profile desktop add @ziyingzhishang/dsh-codex-style@latest
```

> The name you type in "Add plugin" is the same package name that goes after `dsh plugin add`; `@latest` installs the newest stable release.

After installing, open **Settings → Codex Style** (or the appearance button at the bottom of the sidebar): four tabs — Palette / Typography / Interface / Data.

## Update

For every release, **one click in DSH is all it takes**:

1. Open the Plugins page → open `@ziyingzhishang/dsh-codex-style`;
2. In the **Version** block at the bottom you'll see the current and available versions — click **Update to x.y.z**;
3. If a restart is required, refresh the page or restart the app.

Command line (equivalent):

```bash
dsh plugin --profile desktop update @ziyingzhishang/dsh-codex-style@latest
```

> The Version block only appears for versions **installed from the npm registry**. Dev installs via local path (`file:` / `link:`), Git or a tarball won't show it — reinstall with the command above to switch.

## Uninstall

- GUI: Plugins page → bundle details → **Remove**;
- Command line: `dsh plugin --profile desktop remove @ziyingzhishang/dsh-codex-style`.

You can reinstall at any time the same way as **Install**; **appearance settings are stored locally and survive uninstalling**.

## Features

### Theme layer (warm, light + dark)

- Rice-paper canvas / white cards / warm hairline borders / ink-colored labels / coral accent, with light and dark themes tuned independently
- **8 palettes**: Paper (low blue light) / Amber Paper (warmest) / Moss (eye-friendly green) / Mint (fresh) / Slate (calming) / Graphite (low contrast) / Indigo (dark-friendly) / Native (follow DSH); each card shows its light and dark variants side by side
- **4 accent colors**: Coral / Indigo / Teal / Amber, plus custom `#RGB` / `#RRGGBB` input
- **Background temperature** (cool / neutral / warm) fine-tunes neutral surfaces; **contrast** (standard AA / enhanced) separates text from borders; **sidebar depth** (flat / subtle / defined) controls how the sidebar relates to the main area
- Only surfaces and neutral text move — **semantic colors (error / success / warning) stay fixed**; light/dark always follows the DSH appearance

### Typography

- **Four reading presets**: Standard (fully follows the host) / Comfortable reading (15px · line height 1.7 · narrow 760) / Compact (13px · line height 1.45 · wide 920) / Large text (17px · line height 1.7 · wide 920) — font size, line height and column width in one shot
- Pick a preset first; details live in an "Advanced fine-tuning" collapsible section that shows a one-line summary when collapsed (follow host · 14px · fit · standard)
- Body font / code font / body size / code size / **content width** / **line height** / information density — every item is individually adjustable, no preset required
- Fonts come from a dropdown of common stacks (follow host / system / PingFang / serif / Source Han Sans / Inter); choosing "Custom…" opens free text input; sizes step ±1 with a "follow host" checkbox

### Interface

- **Interface language**: override the plugin UI language (Follow host / English / Simplified Chinese / Traditional Chinese (HK) / Traditional Chinese (TW)); Traditional Chinese is also registered natively into the host locale catalog — it shows up in the host's General language selector and is unregistered automatically when the plugin is disabled. The override applies instantly, no refresh needed
- Custom sidebar logo (PNG / JPG / SVG / WebP, ≤2MB, drag & drop supported)
- Sidebar width (compact / standard / roomy), corner radius (standard / crisp / soft), motion (standard / reduced)
- Session flyout status dots toggle (pulsing while running, green dot when finished-unread) and composer grab handle toggle

### Data

- **Always-visible timestamps**: send time shown next to every message (hover-only by default)
- **Always-visible process summaries**: collapsed "thinking / tool" summary rows are expanded and visible by default
- Export / import appearance config as JSON; "Reset all to defaults" restores the just-installed look in one click (with confirmation)

### Layout & interaction

- Codex-style left icon rail: continuous collapse/expand animation, rail and expanded sidebar share the same base color
- Two-level sidebar: panel area and region area share one scroll column, so the recent-sessions flyout isn't yanked away while scrolling the conversation
- Hover "New session" on the icon rail to pop a recent-sessions quick-switch flyout (grouped by directory, with running-state dots)
- The composer grab handle follows the pointer, extended to 64px and tapered at both ends
- Coordinated right-sidebar layout: minimum widths hold and icon flicker is avoided while resizing the window

### The appearance settings page itself

- **Sticky tab bar** on the main page (Palette / Typography / Interface / Data) that stays put while switching tabs; on narrow windows the bar scrolls horizontally instead of wrapping or squashing
- Every change hits the main view immediately — no refresh; picking a palette card re-colors the whole window on the spot
- Each section resets to defaults on its own; the page header shows "N changed / untouched"

## Compatibility & fallback

- Targets the **DSH 0.2.x** web client (desktop and web), currently verified on the 0.2.2 series;
- Layout rules hang entirely off **structural signatures** of the host DOM: when a DSH upgrade breaks the signatures, all layout rules disable together and the **native layout takes over automatically**; the theme layer and icon rail are unaffected either way;
- Verified on real macOS hardware only; Windows / Linux unverified. If the layout misbehaves, disable the plugin to fall back to the native look.

## FAQ

**Nothing changed after installing?**
Make sure the plugin toggle is on, then refresh the page; the desktop app must be fully quit and reopened (plugins load at startup — a page refresh is not enough).

**Can I have just the colors without the sidebar changes?**
Yes. Colors and layout are two independent rule layers — disable the layout layer or switch the palette to "Native" to opt out of either.

**Does it touch my conversation data?**
No. The plugin only injects styles and appearance settings; it never reads or writes conversation content, and settings stay on your machine.

**The interface reverted to default after a DSH upgrade?**
That's the designed safety behavior: when structural signatures mismatch, layout rules disable entirely. Once the plugin ships an update, click "Update" in DSH.

**Can I use it with other theme plugins?**
They modify the same set of variables on the same surface — enable only one theme plugin at a time to avoid overrides.

**No "Update" button in the Version block?**
That means the current install is a local path / Git / tarball version. Reinstall with `dsh plugin --profile desktop add @ziyingzhishang/dsh-codex-style@latest` to switch to the registry version.

## Docs

| Doc                                            | Contents                                                                               |
| ---------------------------------------------- | -------------------------------------------------------------------------------------- |
| [CHANGELOG.md](./CHANGELOG.md)                 | What changed in each version and which pitfalls were fixed                             |
| [docs/architecture.md](./docs/architecture.md) | Plugin layering, host contract, fallback mechanism, preview-binding principles         |
| [docs/releasing.md](./docs/releasing.md)       | Maintainer release checklist (build / test / 2FA publish / artifact checks / rollback) |
| [docs/verify/](./docs/verify)                  | On-device verification evidence (cascade fixes, selection alignment, etc.)             |

## Development

```bash
npm install
npm run build       # bundle src/ → client.js with esbuild
npm run check       # only verify the artifact is in sync with sources (used by CI)
npm run typecheck   # tsc -p jsconfig.json (checkJs, no emit)
npm test            # typecheck + smoke + unit tests + i18n gate + nesting equivalence
npm run audit:host  # health-check the upstream DOM contract (do host elements/variables still exist)
```

For local debugging you can install via a profile link (development only, not the release path):

```bash
cd ~/.dsh/profiles/<your-profile>     # e.g. desktop
pnpm add link:/absolute/path/to/dsh-codex-style
```

Then add `@ziyingzhishang/dsh-codex-style` to that profile's enabled-plugin list and restart DSH. **Before a formal release, remove the link install and use the registry version — otherwise the Version block won't appear.**

### Directory structure

```
src/
  entry.js               client entry
  dom-contract.js        contract with the host DOM (selectors / structural signatures /
                         self-drawn variable registration)
  i18n.js                unified copy core (locale detection chain / dictionary keys /
                         user language override / translate factory)
  stylesheet.js          stylesheet assembly
  styles/                per-domain styles: rail / sidebar-levels / composer / session-flyout /
                         panel-switch / conversation-card / appearance-panel / fonts / preferences
  theme/                 palette & color engine (palette.js / color.js)
  theme-tokens.js        --cx-* derived token layer
  settings/              appearance settings page (model / files / apply / register / tabs / ui / copy)
  features/              interaction features: panel-switch / session-flyout / composer-resize
scripts/
  build.mjs              esbuild bundling
  audit-host-contract.mjs upstream contract health check
  check-nesting-equivalence.mjs  nested structural signature equivalence check
  check-i18n.mjs         hard-coded copy gate outside dictionaries (with self-test)
test/
  smoke.mjs              artifact & contract smoke tests (incl. cascade contract assertions)
  unit/                  unit tests (composer-resize / panel-switch / session-flyout /
                         appearance-settings / settings-tabs / settings-layout-contain /
                         preview-binding / palette / i18n)
  nesting-baseline.json  nesting baseline
bench/                   jank benchmarks (HTML + recorded results)
docs/                    architecture notes, release checklist, screenshots (assets/) and
                         verification evidence (verify/)
```

### Release

See [docs/releasing.md](./docs/releasing.md). Summary: `npm version patch|minor|major` → `npm publish` (`prepublishOnly` runs the build and full test suite automatically) → confirm the registry tarball is downloadable → push the tag → users click "Update" in the DSH plugins page.

## Maintainer notes

DSH upgrades refactor the sidebar DOM: class-name hashes are stable per file path, but nesting structure may change. That's why **layout rules hang entirely under `:has()` structural signatures** — once a signature mismatches, all rules disable and the host's native layout takes over completely, avoiding half-applied states. When touching layout, update `test/nesting-baseline.json` and run `npm test` in the same change.

When adding appearance settings, wire new items into both `previewStyle()` in `src/settings/model.js` and the `var(--cx-pv-*, baseline)` consumers in `src/styles/appearance-panel.js`, and register the new variable in `src/dom-contract.js` — otherwise `test/unit/preview-binding.test.mjs` will reject "computed but unused" fake bindings.

`--dsw-font` / `--dsw-font-mono` for file/document previews may be undefined on the host side; `src/styles/fonts.js` fills them in. That block can be deleted wholesale once the host fixes it upstream.

## Version & release

- Package name `@ziyingzhishang/dsh-codex-style`, published as a proper npm package since **1.14.0**; current **1.15.5**;
- Releases are stable (no `-rc` or other pre-release suffixes); DSH's "Update" only offers the newest non-prerelease version;
- The `name` in the plugin entry of `cordis.patch.yml` must equal the `name` in `package.json` (the bundle resolves modules by it after install), and `npm test` verifies they match;
- Every version's changes are recorded in [CHANGELOG.md](./CHANGELOG.md).

> Note: there is another package named `dsh-codex-style` on npm from a **different author** (unrelated to this plugin). Look for the `@ziyingzhishang/` scope.

## License

[MIT](./LICENSE)
