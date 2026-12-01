## 36.2.0 (2026-12-01)

### 🚀 Features

- **icons:** update icon sets to latest upstream versions ([#280](https://github.com/ng-icons/ng-icons/pull/280))
- **openng-icons:** freeze primeicons at 7.0.0 and add @ng-icons/openng-icons ([#277](https://github.com/ng-icons/ng-icons/pull/277), [#268](https://github.com/ng-icons/ng-icons/issues/268))

### 🩹 Fixes

- **documentation:** keep variant chips when every variant in a set is muted ([#276](https://github.com/ng-icons/ng-icons/pull/276))

### ❤️ Thank You

- Ashley Hunter
- Jeevan @JeevanMahesha
- Marc Stammerjohann @marcjulian

## 36.1.0 (2026-09-25)

### 🚀 Features

- **core:** support Trusted Types when inserting icon svgs ([#275](https://github.com/ng-icons/ng-icons/pull/275), [#274](https://github.com/ng-icons/ng-icons/issues/274))
- ⚠️  **font-awesome:** upgrade to Font Awesome Free 7.3.1 ([#273](https://github.com/ng-icons/ng-icons/pull/273))

### ⚠️  Breaking Changes

- **font-awesome:** upgrade to Font Awesome Free 7.3.1  ([#273](https://github.com/ng-icons/ng-icons/pull/273))

### ❤️ Thank You

- Anton Pieper @AntonPieper
- apieper
- Ashley Hunter

# 36.0.0 (2026-09-02)

### 🚀 Features

- ⚠️ **core:** scope IconName to the icon packages you install ([#272](https://github.com/ng-icons/ng-icons/pull/272), [#270](https://github.com/ng-icons/ng-icons/issues/270))

### ⚠️ Breaking Changes

- **core:** `IconName` no longer contains every icon ng-icons ships, only the ones you import ([#272](https://github.com/ng-icons/ng-icons/pull/272))

  Each icon entry point now contributes its names to an `NgIconNameMap` interface in `@ng-icons/core`, so `IconName` holds only icons you have actually imported. Annotating a value as `IconName` with a name from a set you have not installed is now an error, and autocomplete no longer offers icons that would render nothing.

  Templates are unaffected: the `name` input is typed `IconType`, which still accepts any string, so aliases registered with `provideIcons`, names resolved by an icon loader, and custom sets all keep working. Nothing changed at runtime.

  If an `IconName` annotation stops compiling, import the package that provides the icon, or annotate with `IconType` if you deliberately want to accept any string.

  Every icon package now declares `@ng-icons/core` as a peer dependency. Packages are released in lockstep, so upgrading them together satisfies it.

  See the [release notes](https://github.com/ng-icons/ng-icons/releases/tag/v36.0.0) for the full migration guide.

### ❤️ Thank You

- Ashley Hunter

## 35.1.0 (2026-08-27)

### 🚀 Features

- **core:** add Keyline Icons and Reicon ([#269](https://github.com/ng-icons/ng-icons/pull/269))
- **documentation:** rebuild the docs site with AnalogJS ([#265](https://github.com/ng-icons/ng-icons/pull/265))

### ❤️ Thank You

- Ashley Hunter

## 35.0.1 (2026-08-06)

### 🩹 Fixes

- **core:** repair ng-add packaging ([#264](https://github.com/ng-icons/ng-icons/pull/264))

### ❤️ Thank You

- Ashley Hunter

# 35.0.0 (2026-08-06)

### 🩹 Fixes

- address review feedback on Angular v22 upgrade ([#263](https://github.com/ng-icons/ng-icons/pull/263), [#262](https://github.com/ng-icons/ng-icons/issues/262))

### ❤️ Thank You

- Ashley Hunter

# 34.0.0 (2026-07-09)

### 🚀 Features

- **icons:** update icon sets to latest upstream versions ([#258](https://github.com/ng-icons/ng-icons/pull/258))
- **lucide:** update to v1.23 ([#256](https://github.com/ng-icons/ng-icons/pull/256))

### 🩹 Fixes

- unblock release (peer-dep ranges) and remove broken nx distribution ([#260](https://github.com/ng-icons/ng-icons/pull/260))

### 🔥 Performance

- **ci:** speed up CI - pin sources, cache playwright, drift-check icons ([#259](https://github.com/ng-icons/ng-icons/pull/259))

### ❤️ Thank You

- Ashley Hunter
- Marc Stammerjohann @marcjulian

## 33.4.0 (2026-07-07)

### 🚀 Features

- **core:** add PrimeIcons ([#254](https://github.com/ng-icons/ng-icons/pull/254))

### ❤️ Thank You

- Ashley Hunter

## 33.3.0 (2026-06-20)

### 🚀 Features

- **core:** add Fluent UI icons ([#252](https://github.com/ng-icons/ng-icons/pull/252))

### ❤️ Thank You

- Ashley Hunter

## 33.2.4 (2026-06-12)

### 🩹 Fixes

- **core:** restore inline style on root svg element when CSP is enabled ([#250](https://github.com/ng-icons/ng-icons/pull/250), [#246](https://github.com/ng-icons/ng-icons/issues/246))

### ❤️ Thank You

- Ashley Hunter

## 33.2.3 (2026-05-29)

### 🩹 Fixes

- **iconoir:** split regular and solid into separate entry points ([#249](https://github.com/ng-icons/ng-icons/pull/249), [#248](https://github.com/ng-icons/ng-icons/issues/248))

### ❤️ Thank You

- Ashley Hunter

## 33.2.2 (2026-04-20)

### 🩹 Fixes

- **docs:** disable Google Fonts inlining in production build ([#244](https://github.com/ng-icons/ng-icons/pull/244))
- **material-symbols:** correct icon name generation and regenerate exports ([#245](https://github.com/ng-icons/ng-icons/pull/245))

### ❤️ Thank You

- Ashley Hunter
- Claude
- Claude Opus 4.6 (1M context)

## 33.2.1 (2026-04-12)

### 🚀 Features

- **core:** add Lobe Icons and remove Jest dependencies ([#236](https://github.com/ng-icons/ng-icons/pull/236))

### 🩹 Fixes

- add repository field to schematics and material-symbols packages ([#241](https://github.com/ng-icons/ng-icons/pull/241))
- correct package versions and commit release changes ([#242](https://github.com/ng-icons/ng-icons/pull/242))
- remove stale peerDependency and fix release changelog configuration ([#243](https://github.com/ng-icons/ng-icons/pull/243))
- **lobe-icons:** remove custom release config blocking nx release version ([#240](https://github.com/ng-icons/ng-icons/pull/240))
- **solar-icons:** #237 - honor currentColor in Line Duotone variant ([#238](https://github.com/ng-icons/ng-icons/pull/238), [#237](https://github.com/ng-icons/ng-icons/issues/237))

### ❤️ Thank You

- Ashley Hunter
- Claude
- Claude Opus 4.6 (1M context)

# 33.0.0 (2025-11-21)

### 🚀 Features

- angular 21 ([#214](https://github.com/ng-icons/ng-icons/pull/214))

### ❤️ Thank You

- Ashley Hunter

## 32.5.0 (2025-11-18)

This was a version bump only, there were no code changes.

## 32.4.0 (2025-11-07)

- fix: resolve angular 20 localization extraction issue ([#209](https://github.com/ng-icons/ng-icons/pull/209))

### ❤️ Thank You

- Florian Sey @sey

## 32.3.0 (2025-11-04)

### 🩹 Fixes

- icons with ids ([#206](https://github.com/ng-icons/ng-icons/pull/206))

### ❤️ Thank You

- Ashley Hunter

## 32.2.0 (2025-10-13)

### 🚀 Features

- update lucide ([0020400](https://github.com/ng-icons/ng-icons/commit/0020400))

### ❤️ Thank You

- Ashley Hunter

## 32.1.0 (2025-07-20)

### 🚀 Features

- auto-scroll to info section when iconset is selected ([#191](https://github.com/ng-icons/ng-icons/pull/191))

- fix iconsax type

### ❤️ Thank You

- Jeevan @JeevanMahesha
- @lprevidente

# 32.0.0 (2025-06-09)

### 🚀 Features

- add angular v20 support ([#186](https://github.com/ng-icons/ng-icons/pull/186))
- icon updates ([#187](https://github.com/ng-icons/ng-icons/pull/187))

### ❤️ Thank You

- Ashley Hunter
- Jeevan Mahesha

## 31.4.0 (2025-05-14)

### 🚀 Features

- heroicons micro ([#184](https://github.com/ng-icons/ng-icons/pull/184))

### ❤️ Thank You

- Ashley Hunter

## 31.3.0 (2025-04-16)

This was a version bump only, there were no code changes.

## 31.2.0 (2025-03-13)

### 🚀 Features

- adding boxicons iconset ([#180](https://github.com/ng-icons/ng-icons/pull/180))

### ❤️ Thank You

- Ashley Hunter

## 31.1.0 (2025-03-12)

### 🚀 Features

- material symbols ([#178](https://github.com/ng-icons/ng-icons/pull/178))

### 🩹 Fixes

- material icon background ([c7a9096](https://github.com/ng-icons/ng-icons/commit/c7a9096))
- game icon background ([e4514ab](https://github.com/ng-icons/ng-icons/commit/e4514ab))

### ❤️ Thank You

- Ashley Hunter @ashley-hunter

# 31.0.0 (2025-03-08)

### 🚀 Features

- mynaui ([#170](https://github.com/ng-icons/ng-icons/pull/170))
- ⚠️  add role='img' and aria-hidden='true' to icon by default ([#173](https://github.com/ng-icons/ng-icons/pull/173))

### ⚠️  Breaking Changes

- aria-hidden changed from undefined to true by default  Closes #172"

### ❤️ Thank You

- Ashley Hunter
- lukonik @lukonik

## 30.3.0 (2025-02-13)

### 🚀 Features

- **glyph:** support ng module ([#167](https://github.com/ng-icons/ng-icons/pull/167))

### ❤️  Thank You

- Ashley Hunter

## 30.2.0 (2024-12-31)

### 🚀 Features

- svgl icons ([#161](https://github.com/ng-icons/ng-icons/pull/161))

### ❤️ Thank You

- Ashley Hunter

## 30.1.0 (2024-12-28)

### 🚀 Features

- solar icons ([#160](https://github.com/ng-icons/ng-icons/pull/160))

### ❤️ Thank You

- Ashley Hunter

# 30.0.0 (2024-12-28)

### 🚀 Features

- add angular v19 support ([#158](https://github.com/ng-icons/ng-icons/pull/158))

### ❤️ Thank You

- Enea Jahollari @eneajaho

## 29.10.0 (2024-11-19)

### 🚀 Features

- flag icons ([#157](https://github.com/ng-icons/ng-icons/pull/157))

### ❤️  Thank You

- Ashley Hunter

## 29.9.0 (2024-11-11)

### 🚀 Features

- crypto colored icons ([#152](https://github.com/ng-icons/ng-icons/pull/152))
- adding game icons ([#154](https://github.com/ng-icons/ng-icons/pull/154))

### ❤️  Thank You

- Ashley Hunter

## 29.8.0 (2024-11-10)

### 🚀 Features

- crypto colored icons ([#152](https://github.com/ng-icons/ng-icons/pull/152))

### ❤️  Thank You

- Ashley Hunter

## 29.7.0 (2024-11-09)

### 🚀 Features

- **core:** icon stack ([#150](https://github.com/ng-icons/ng-icons/pull/150))

### ❤️  Thank You

- Ashley Hunter

## 29.6.1 (2024-11-01)

### 🩹 Fixes

- **core:** icon color should allow override in global styles ([#147](https://github.com/ng-icons/ng-icons/pull/147))

### ❤️  Thank You

- Ashley Hunter

## 29.6.0 (2024-10-31)

### 🚀 Features

- icon color variable ([#145](https://github.com/ng-icons/ng-icons/pull/145))

### ❤️  Thank You

- Ashley Hunter

## 29.5.2 (2024-10-25)

### 🩹 Fixes

- **core:** allow sizing variable inheritance ([#144](https://github.com/ng-icons/ng-icons/pull/144))

### ❤️  Thank You

- Ashley Hunter

## 29.5.1 (2024-09-28)


### 🚀 Features

- updating iconsets ([#143](https://github.com/ng-icons/ng-icons/pull/143))

### ❤️  Thank You

- Ashley Hunter

## 29.5.0 (2024-08-20)


### 🩹 Fixes

- duplicate icon in ssr ([#138](https://github.com/ng-icons/ng-icons/pull/138))

### ❤️  Thank You

- Ashley Hunter

## 29.4.0 (2024-08-16)


### 🚀 Features

- add strokeWidth to global configuration ([#135](https://github.com/ng-icons/ng-icons/pull/135))

### ❤️  Thank You

- Clara Castillo
