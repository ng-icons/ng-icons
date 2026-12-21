/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { names } from '@nx/devkit';
import { dirname } from 'path';
import type { CustomPlugin } from 'svgo';
import { isNeuralFill, isNeuralOutline } from './neural-icons';
import { reiconDuotoneIcons, reiconIcons } from './reicon';
export const iconsets: Iconset[] = [
  {
    glob: 'node_modules/heroicons/24/outline/**/*.svg',
    output: 'packages/heroicons/outline/src/index.ts',
    getIconName: (name: string) => `hero${name}`,
  },
  {
    glob: 'node_modules/heroicons/24/solid/**/*.svg',
    output: 'packages/heroicons/solid/src/index.ts',
    getIconName: (name: string) => `hero${name}Solid`,
  },
  {
    glob: 'node_modules/heroicons/20/solid/**/*.svg',
    output: 'packages/heroicons/mini/src/index.ts',
    getIconName: (name: string) => `hero${name}Mini`,
  },
  {
    glob: 'node_modules/heroicons/16/solid/**/*.svg',
    output: 'packages/heroicons/micro/src/index.ts',
    getIconName: (name: string) => `hero${name}Micro`,
  },
  {
    glob: 'node_modules/feather-icons/dist/icons/**/*.svg',
    output: 'packages/feather-icons/src/index.ts',
    getIconName: (name: string) => `feather${name}`,
  },
  {
    glob: 'node_modules/jam-icons/svg/**/*.svg',
    output: 'packages/jam-icons/src/index.ts',
    getIconName: (name: string) => `jam${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@primer/octicons/build/svg/**/*-16.svg',
    output: 'packages/octicons/src/index.ts',
    getIconName: (name: string) => `oct${name.replace('16', '')}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@primer/octicons/build/svg/**/*-24.svg',
    output: 'packages/octicons/large/src/index.ts',
    getIconName: (name: string) => `oct${name.replace('24', '')}Large`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'icons/**/*.svg',
    gitRepo: 'https://github.com/radix-ui/icons.git',
    gitRef: '112af91ad275a63c3a29b0da2588342af74ef9bf',
    gitPath: 'packages/radix-icons',
    output: 'packages/radix-icons/src/index.ts',
    getIconName: (name: string) => `radix${name}`,
  },
  {
    glob: 'node_modules/@tabler/icons/icons/outline/**/*.svg',
    output: 'packages/tabler-icons/src/index.ts',
    getIconName: (name: string) => `tabler${name}`,
  },
  {
    glob: 'node_modules/@tabler/icons/icons/filled/**/*.svg',
    output: 'packages/tabler-icons/fill/src/index.ts',
    getIconName: (name: string) => `tabler${name}Fill`,
  },
  {
    glob: 'node_modules/css.gg/icons/svg/**/*.svg',
    output: 'packages/css-gg/src/index.ts',
    getIconName: (name: string) => `css${name}`,
  },
  {
    glob: '**/*.svg',
    gitRepo: 'https://github.com/artcoholic/akar-icons-app.git',
    gitRef: 'c6fe9e3fcdfb8b21829665823b43adf79dba31f8',
    gitPath: 'src/svg',
    output: 'packages/akar-icons/src/index.ts',
    getIconName: (name: string) => `akar${name}`,
    svg: {
      colorAttr: 'stroke',
      removeStroke: true,
    },
  },
  {
    glob: 'node_modules/bootstrap-icons/icons/**/*.svg',
    output: 'packages/bootstrap-icons/src/index.ts',
    getIconName: (name: string) => `bootstrap${name}`,
  },
  {
    glob: 'node_modules/devicon/icons/**/*.svg',
    filter: name =>
      name.endsWith('plain.svg') || name.endsWith('plain-wordmark.svg'),
    output: 'packages/devicon/plain/src/index.ts',
    getIconName: (name: string) => {
      return `di${name}`;
    },
    svg: {
      removeColor: true,
    },
  },
  {
    glob: 'node_modules/devicon/icons/**/*.svg',
    filter: name =>
      name.endsWith('original.svg') || name.endsWith('original-wordmark.svg'),
    output: 'packages/devicon/original/src/index.ts',
    getIconName: (name: string) => {
      return `di${name}`;
    },
  },
  {
    glob: 'node_modules/devicon/icons/**/*.svg',
    filter: name =>
      name.endsWith('line.svg') || name.endsWith('line-wordmark.svg'),
    output: 'packages/devicon/line/src/index.ts',
    getIconName: (name: string) => {
      return `di${name}`;
    },
    svg: {
      colorAttr: 'stroke',
      removeColor: true,
    },
  },
  {
    glob: 'node_modules/ionicons/dist/svg/**/*.svg',
    output: 'packages/ionicons/src/index.ts',
    getIconName: (name: string) => `ion${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@material-icons/svg/svg/**/baseline.svg',
    output: 'packages/material-icons/baseline/src/index.ts',
    getIconName: (name: string, path: string) => {
      const iconName = names(dirname(path).split(/[\\/]/).pop()!).className;
      return `mat${iconName}`;
    },
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@material-icons/svg/svg/**/outline.svg',
    output: 'packages/material-icons/outline/src/index.ts',
    getIconName: (name: string, path: string) => {
      const iconName = names(dirname(path).split(/[\\/]/).pop()!).className;
      return `mat${iconName}Outline`;
    },
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@material-icons/svg/svg/**/round.svg',
    output: 'packages/material-icons/round/src/index.ts',
    getIconName: (name: string, path: string) => {
      const iconName = names(dirname(path).split(/[\\/]/).pop()!).className;
      return `mat${iconName}Round`;
    },
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@material-icons/svg/svg/**/sharp.svg',
    output: 'packages/material-icons/sharp/src/index.ts',
    getIconName: (name: string, path: string) => {
      const iconName = names(dirname(path).split(/[\\/]/).pop()!).className;
      return `mat${iconName}Sharp`;
    },
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/iconoir/icons/regular/**/*.svg',
    output: 'packages/iconoir/regular/src/index.ts',
    getIconName: (name: string) => `iconoir${name}`,
  },
  {
    glob: 'node_modules/iconoir/icons/solid/**/*.svg',
    output: 'packages/iconoir/solid/src/index.ts',
    getIconName: (name: string) => `iconoir${name}Solid`,
  },
  {
    glob: 'node_modules/cryptocurrency-icons/svg/black/**/*.svg',
    output: 'packages/cryptocurrency-icons/src/index.ts',
    getIconName: (name: string) => `crypto${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/cryptocurrency-icons/svg/color/**/*.svg',
    output: 'packages/cryptocurrency-icons/colored/src/index.ts',
    getIconName: (name: string) => `crypto${name}Colored`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/simple-icons/icons/**/*.svg',
    output: 'packages/simple-icons/src/index.ts',
    getIconName: (name: string) => `simple${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/typicons.font/src/svg**/*.svg',
    output: 'packages/typicons/src/index.ts',
    getIconName: (name: string) => `typ${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: '**/*.svg',
    gitRepo: 'https://github.com/amitjakhu/dripicons.git',
    gitRef: 'b8b7035c6c0f34035b0a78af4b393a3fd8628c38',
    gitPath: 'SVG',
    output: 'packages/dripicons/src/index.ts',
    getIconName: (name: string) => `drip${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: '**/*.svg',
    gitRepo: 'https://github.com/UXAspects/UXAspects.git',
    gitRef: '5d63a0e39423bc331994e06e8bb2ba5b5517e799',
    gitPath: 'src/icons/ux',
    output: 'packages/ux-aspects/src/index.ts',
    getIconName: (name: string) => `aspects${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: '**/*.svg',
    gitRepo: 'https://github.com/Klarr-Agency/Circum-Icons.git',
    gitRef: 'cec1364b5199f55e946a9a8360385a958b98cc60',
    gitPath: 'svg',
    output: 'packages/circum-icons/src/index.ts',
    getIconName: (name: string) => `circum${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/material-icon-theme/icons/*.svg',
    output: 'packages/material-file-icons/colored/src/index.ts',
    getIconName: (name: string) => `matf${name}Colored`,
  },
  {
    glob: 'node_modules/material-icon-theme/icons/!(folder)*.svg',
    output: 'packages/material-file-icons/uncolored/src/index.ts',
    getIconName: (name: string) => `matf${name}Uncolored`,
    svg: {
      removeColor: true,
      removeBackground: true,
    },
  },
  {
    glob: 'node_modules/lucide-static/icons/*.svg',
    output: 'packages/lucide/src/index.ts',
    getIconName: (name: string) => `lucide${name}`,
  },
  {
    glob: 'node_modules/remixicon/icons/**/*.svg',
    output: 'packages/remixicon/src/index.ts',
    getIconName: (name: string) => `remix${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: '*.svg',
    gitRepo: 'https://github.com/FortAwesome/Font-Awesome.git',
    gitRef: '14c65a3747d0f3b751f15831fc719236aea8729d',
    gitPath: 'svgs/solid',
    output: 'packages/font-awesome/solid/src/index.ts',
    getIconName: (name: string) => `faSolid${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: '*.svg',
    gitRepo: 'https://github.com/FortAwesome/Font-Awesome.git',
    gitRef: '14c65a3747d0f3b751f15831fc719236aea8729d',
    gitPath: 'svgs/regular',
    output: 'packages/font-awesome/regular/src/index.ts',
    getIconName: (name: string) => `fa${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: '*.svg',
    gitRepo: 'https://github.com/FortAwesome/Font-Awesome.git',
    gitRef: '14c65a3747d0f3b751f15831fc719236aea8729d',
    gitPath: 'svgs/brands',
    output: 'packages/font-awesome/brands/src/index.ts',
    getIconName: (name: string) => `faBrand${name}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: '**/*.svg',
    gitRepo: 'https://github.com/lusaxweb/iconsax.git',
    gitRef: '67c8869d0142557d4f70e0a76664d1a71c70f73a',
    gitPath: 'static/Iconsax/Svg/All/bold',
    output: 'packages/iconsax/bold/src/index.ts',
    getIconName: (name: string) => `sax${getIconSaxName(name)}Bold`,
    svg: {
      removeColor: true,
    },
  },
  {
    glob: '**/*.svg',
    gitRepo: 'https://github.com/lusaxweb/iconsax.git',
    gitRef: '67c8869d0142557d4f70e0a76664d1a71c70f73a',
    gitPath: 'static/Iconsax/Svg/All/bulk',
    output: 'packages/iconsax/bulk/src/index.ts',
    getIconName: (name: string) => `sax${getIconSaxName(name)}Bulk`,
    svg: {
      removeColor: true,
    },
  },
  {
    glob: '**/*.svg',
    gitRepo: 'https://github.com/lusaxweb/iconsax.git',
    gitRef: '67c8869d0142557d4f70e0a76664d1a71c70f73a',
    gitPath: 'static/Iconsax/Svg/All/outline',
    output: 'packages/iconsax/outline/src/index.ts',
    getIconName: (name: string) => `sax${getIconSaxName(name)}Outline`,
    svg: {
      removeColor: true,
    },
  },
  {
    glob: 'node_modules/tdesign-icons-svg/src/**/*.svg',
    output: 'packages/tdesign-icons/src/index.ts',
    getIconName: (name: string) => `tdesign${name}`,
  },
  {
    glob: 'node_modules/@phosphor-icons/core/assets/bold/*-bold.svg',
    output: 'packages/phosphor-icons/bold/src/index.ts',
    getIconName: (name: string) => `phosphor${names(name).className}`,
  },
  {
    glob: 'node_modules/@phosphor-icons/core/assets/duotone/*-duotone.svg',
    output: 'packages/phosphor-icons/duotone/src/index.ts',
    getIconName: (name: string) => `phosphor${names(name).className}`,
  },
  {
    glob: 'node_modules/@phosphor-icons/core/assets/fill/*-fill.svg',
    output: 'packages/phosphor-icons/fill/src/index.ts',
    getIconName: (name: string) => `phosphor${names(name).className}`,
  },
  {
    glob: 'node_modules/@phosphor-icons/core/assets/light/*-light.svg',
    output: 'packages/phosphor-icons/light/src/index.ts',
    getIconName: (name: string) => `phosphor${names(name).className}`,
  },
  {
    glob: 'node_modules/@phosphor-icons/core/assets/regular/*.svg',
    output: 'packages/phosphor-icons/regular/src/index.ts',
    getIconName: (name: string) => `phosphor${names(name).className}`,
  },
  {
    glob: 'node_modules/@phosphor-icons/core/assets/thin/*-thin.svg',
    output: 'packages/phosphor-icons/thin/src/index.ts',
    getIconName: (name: string) => `phosphor${names(name).className}`,
  },
  {
    glob: 'node_modules/lets-icons/icons/*-light.svg',
    output: 'packages/lets-icons/light/src/index.ts',
    getIconName: (name: string) => `lets${names(name).className}`,
  },
  {
    glob: 'node_modules/lets-icons/icons/*-fill.svg',
    output: 'packages/lets-icons/fill/src/index.ts',
    getIconName: (name: string) => `lets${names(name).className}`,
  },
  {
    glob: 'node_modules/lets-icons/icons/*-duotone.svg',
    output: 'packages/lets-icons/duotone/src/index.ts',
    getIconName: (name: string) => `lets${names(name).className}`,
  },
  {
    glob: 'node_modules/lets-icons/icons/*-duotone-line.svg',
    output: 'packages/lets-icons/duotone-line/src/index.ts',
    getIconName: (name: string) => `lets${names(name).className}`,
  },
  {
    glob: 'node_modules/lets-icons/icons/*.svg',
    filter: name =>
      !name.endsWith('-fill.svg') &&
      !name.endsWith('-light.svg') &&
      !name.endsWith('-duotone.svg') &&
      !name.endsWith('-duotone-line.svg'),
    output: 'packages/lets-icons/regular/src/index.ts',
    getIconName: (name: string) => `lets${names(name).className}`,
  },
  {
    glob: 'node_modules/@ng-icons/svgs/huge-icons/*.svg',
    output: 'packages/huge-icons/src/index.ts',
    getIconName: (name: string) =>
      `huge${names(name).className.replace('StrokeRounded', '')}`,
    svg: {
      colorAttr: 'stroke',
      removeStroke: true,
    },
  },
  {
    glob: 'node_modules/game-icons/**/*.svg',
    output: 'packages/game-icons/src/index.ts',
    getIconName: (name: string) => `game${name}`,
    svg: {
      removeColor: true,
      removeBackground: true,
    },
  },
  {
    glob: 'node_modules/flag-icons/flags/4x3/**/*.svg',
    output: 'packages/flag-icons/src/index.ts',
    getIconName: (name: string) => `flag${name}`,
  },
  {
    glob: 'node_modules/flag-icons/flags/1x1/**/*.svg',
    output: 'packages/flag-icons/square/src/index.ts',
    getIconName: (name: string) => `flag${name}Square`,
  },
  {
    glob: 'node_modules/solar-icons/icons/SVG/Bold/**/*.svg',
    output: 'packages/solar-icons/bold/src/index.ts',
    getIconName: (name: string) => `solar${name}Bold`,
    svg: {
      removeColor: true,
    },
  },
  {
    glob: 'node_modules/solar-icons/icons/SVG/Line Duotone/**/*.svg',
    output: 'packages/solar-icons/duotone/src/index.ts',
    getIconName: (name: string) => `solar${name}Duotone`,
    svg: {
      strokeCurrentColor: true,
      fillCurrentColor: true,
    },
  },
  {
    glob: 'node_modules/solar-icons/icons/SVG/Outline/**/*.svg',
    output: 'packages/solar-icons/outline/src/index.ts',
    getIconName: (name: string) => `solar${name}`,
    svg: {
      removeColor: true,
    },
  },
  {
    glob: 'node_modules/solar-icons/icons/SVG/Bold Duotone/**/*.svg',
    output: 'packages/solar-icons/bold-duotone/src/index.ts',
    getIconName: (name: string) => `solar${name}BoldDuotone`,
    svg: {
      removeColor: true,
    },
  },
  {
    glob: 'node_modules/solar-icons/icons/SVG/Broken/**/*.svg',
    output: 'packages/solar-icons/broken/src/index.ts',
    getIconName: (name: string) => `solar${name}Broken`,
    svg: {
      strokeCurrentColor: true,
      fillCurrentColor: true,
    },
  },
  {
    glob: 'node_modules/solar-icons/icons/SVG/Linear/**/*.svg',
    output: 'packages/solar-icons/linear/src/index.ts',
    getIconName: (name: string) => `solar${name}Linear`,
    svg: {
      strokeCurrentColor: true,
      fillCurrentColor: true,
    },
  },
  {
    glob: 'node_modules/@pheralb/svgl/static/library/**/*.svg',
    output: 'packages/svgl/src/index.ts',
    getIconName: (name: string) => `svgl${name}`,
  },
  {
    glob: 'node_modules/@mynaui/icons/icons/**/*.svg',
    output: 'packages/mynaui/outline/src/index.ts',
    getIconName: (name: string) => `myna${name}`,
  },
  {
    glob: 'node_modules/@mynaui/icons/icons-solid/**/*.svg',
    output: 'packages/mynaui/solid/src/index.ts',
    getIconName: (name: string) => `myna${name}Solid`,
  },
  {
    glob: 'node_modules/@material-symbols/svg-400/outlined/**/*.svg',
    output: 'packages/material-symbols/outline/src/index.ts',
    getIconName: (name: string) => {
      return `mat${name}Outline`;
    },
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@material-symbols/svg-400/rounded/**/*.svg',
    output: 'packages/material-symbols/round/src/index.ts',
    getIconName: (name: string) => {
      return `mat${name}Round`;
    },
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@material-symbols/svg-400/sharp/**/*.svg',
    output: 'packages/material-symbols/sharp/src/index.ts',
    getIconName: (name: string) => {
      return `mat${name}Sharp`;
    },
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/boxicons/svg/regular/**/*.svg',
    output: 'packages/boxicons/regular/src/index.ts',
    getIconName: (name: string) => `box${name.substring(2)}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/boxicons/svg/solid/**/*.svg',
    output: 'packages/boxicons/solid/src/index.ts',
    getIconName: (name: string) => `box${name.substring(3)}Solid`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/boxicons/svg/logos/**/*.svg',
    output: 'packages/boxicons/logos/src/index.ts',
    getIconName: (name: string) => `box${name.substring(3)}Logo`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/mono-icons/svg/**/*.svg',
    output: 'packages/mono-icons/src/index.ts',
    getIconName: (name: string) => `mono${name}`,
    svg: {
      strokeCurrentColor: true,
      fillCurrentColor: true,
    },
  },
  {
    glob: 'coolicons SVG/**/*.svg',
    gitRepo: 'https://github.com/krystonschwarze/coolicons.git',
    gitRef: '1a92717b6050b8256465e09a285238a9fa4a1b45',
    gitPath: 'coolicons SVG',
    output: 'packages/coolicons/src/index.ts',
    getIconName: (name: string) => `cool${name}`,
  },
  {
    glob: 'node_modules/@lobehub/icons-static-svg/icons/*.svg',
    filter: (name: string) =>
      !name.endsWith('-color.svg') &&
      !name.endsWith('-text.svg') &&
      !name.endsWith('-brand.svg') &&
      !name.endsWith('-text-color.svg') &&
      !name.endsWith('-brand-color.svg') &&
      !name.endsWith('-text-cn.svg'),
    output: 'packages/lobe-icons/src/index.ts',
    getIconName: (name: string) => `lobe${name}`,
  },
  {
    glob: 'node_modules/@lobehub/icons-static-svg/icons/*-color.svg',
    output: 'packages/lobe-icons/color/src/index.ts',
    getIconName: (name: string) => `lobe${name}`,
  },
  {
    glob: 'node_modules/@fluentui/svg-icons/icons/*_24_regular.svg',
    output: 'packages/fluent-ui/src/index.ts',
    getIconName: (name: string) => `fluent${name.replace(/24Regular$/, '')}`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    glob: 'node_modules/@fluentui/svg-icons/icons/*_24_filled.svg',
    output: 'packages/fluent-ui/filled/src/index.ts',
    getIconName: (name: string) =>
      `fluent${name.replace(/24Filled$/, '')}Filled`,
    svg: {
      colorAttr: 'fill',
    },
  },
  {
    // 8.0.0+ forbids redistribution. See issue #268.
    frozenAt: { pkg: 'primeicons', version: '7.0.0' },
    glob: 'node_modules/primeicons/raw-svg/*.svg',
    output: 'packages/primeicons/src/index.ts',
    getIconName: (name: string) => `prime${name}`,
    svg: {
      // Older icons have no fill (colorAttr adds currentColor to the root);
      // newer ones ship fill="black" on paths (fillCurrentColor rewrites those).
      colorAttr: 'fill',
      fillCurrentColor: true,
    },
  },
  {
    // Successor to the frozen primeicons set: the MIT continuation of the final
    // MIT release of PrimeIcons. See issue #268.
    glob: 'node_modules/@openng/icons/raw-svg/*.svg',
    output: 'packages/openng-icons/src/index.ts',
    getIconName: (name: string) => `openng${name}`,
    svg: {
      colorAttr: 'fill',
      fillCurrentColor: true,
    },
  },
  {
    glob: '*.svg',
    gitRepo: 'https://github.com/keyline-icons/keyline-icons.git',
    gitRef: 'e1fd91ba49518389047c5815bc3e1f1d4a8b31bb',
    gitPath: 'icons/stroke',
    output: 'packages/keyline-icons/src/index.ts',
    getIconName: (name: string) => `keyline${name}`,
  },
  {
    glob: '*.svg',
    gitRepo: 'https://github.com/keyline-icons/keyline-icons.git',
    gitRef: 'e1fd91ba49518389047c5815bc3e1f1d4a8b31bb',
    gitPath: 'icons/duotone',
    output: 'packages/keyline-icons/duotone/src/index.ts',
    getIconName: (name: string) => `keyline${name}Duotone`,
  },
  {
    glob: '*.svg',
    gitRepo: 'https://github.com/keyline-icons/keyline-icons.git',
    gitRef: 'e1fd91ba49518389047c5815bc3e1f1d4a8b31bb',
    gitPath: 'icons/fill',
    output: 'packages/keyline-icons/fill/src/index.ts',
    getIconName: (name: string) => `keyline${name}Fill`,
  },
  {
    icons: () => reiconIcons('Outline'),
    output: 'packages/reicon/src/index.ts',
    getIconName: (name: string) => `reicon${name}`,
  },
  {
    icons: () => reiconIcons('Filled'),
    output: 'packages/reicon/fill/src/index.ts',
    getIconName: (name: string) => `reicon${name}Fill`,
  },
  {
    icons: reiconDuotoneIcons,
    output: 'packages/reicon/duotone/src/index.ts',
    getIconName: (name: string) => `reicon${name}Duotone`,
    svg: {
      // A couple of the duotone icons carry a stray fill="white" path that
      // ignores the icon colour.
      fillCurrentColor: true,
    },
  },
  {
    glob: 'node_modules/@gentleface/icons/svg/line-round/16/*.svg',
    filter: isNotGentlefaceDebian,
    output: 'packages/gentleface/src/index.ts',
    getIconName: (name: string) => `gentleface${name}`,
  },
  {
    glob: 'node_modules/@gentleface/icons/svg/line-soft/16/*.svg',
    filter: isNotGentlefaceDebian,
    output: 'packages/gentleface/line-soft/src/index.ts',
    getIconName: (name: string) => `gentleface${name}LineSoft`,
  },
  {
    glob: 'node_modules/@gentleface/icons/svg/line-sharp/16/*.svg',
    filter: isNotGentlefaceDebian,
    output: 'packages/gentleface/line-sharp/src/index.ts',
    getIconName: (name: string) => `gentleface${name}LineSharp`,
  },
  {
    glob: 'node_modules/@gentleface/icons/svg/solid-round/16/*.svg',
    filter: isNotGentlefaceDebian,
    output: 'packages/gentleface/solid-round/src/index.ts',
    getIconName: (name: string) => `gentleface${name}SolidRound`,
  },
  {
    glob: 'node_modules/@gentleface/icons/svg/solid-soft/16/*.svg',
    filter: isNotGentlefaceDebian,
    output: 'packages/gentleface/solid-soft/src/index.ts',
    getIconName: (name: string) => `gentleface${name}SolidSoft`,
  },
  {
    glob: 'node_modules/@gentleface/icons/svg/solid-sharp/16/*.svg',
    filter: isNotGentlefaceDebian,
    output: 'packages/gentleface/solid-sharp/src/index.ts',
    getIconName: (name: string) => `gentleface${name}SolidSharp`,
  },
  {
    glob: '*.svg',
    gitRepo: 'https://github.com/PedroMorenoTrujillo/neural-icons.git',
    gitRef: 'de6bfc5892917157005e4fce3f3c166903f55f6c',
    gitPath: 'packages/core/svg',
    filter: isNeuralOutline,
    output: 'packages/neural-icons/src/index.ts',
    getIconName: (name: string) => `neural${name}`,
  },
  {
    glob: '*-filled.svg',
    gitRepo: 'https://github.com/PedroMorenoTrujillo/neural-icons.git',
    gitRef: 'de6bfc5892917157005e4fce3f3c166903f55f6c',
    gitPath: 'packages/core/svg',
    filter: isNeuralFill,
    output: 'packages/neural-icons/fill/src/index.ts',
    getIconName: (name: string) => `neural${name.replace(/Filled$/, '')}Fill`,
  },
];
export interface Iconset {
  glob?: string; // where the SVG files are; omit when using `icons`
  // SVG markup by icon name, for sets that publish no SVG files
  icons?: () => Promise<Record<string, string>>;
  filter?: (name: string) => boolean;
  getIconName: (name: string, path: string) => string;
  output: string;
  svg?: SvgOptions;
  deprecated?: boolean;
  deprecatedMessage?: string;
  // Generation fails unless node_modules/<pkg> is exactly this version, so a
  // dependency bump cannot silently move a set that must not be updated.
  frozenAt?: { pkg: string; version: string };
  plugins?: CustomPlugin[];
  // Git repository support
  gitRepo?: string; // e.g., 'https://github.com/owner/repo.git'
  gitRef?: string; // branch, tag, or commit hash
  gitPath?: string; // subdirectory within the repo
}
export interface SvgOptions {
  colorAttr?: 'fill' | 'stroke';
  removeStroke?: boolean;
  removeColor?: boolean;
  removeBackground?: boolean;
  strokeCurrentColor?: boolean;
  fillCurrentColor?: boolean;
}
/**
 *
 * @returns the iconSax name fixing the misspelling error of the word Circle (from Cirlce)
 */
function getIconSaxName(name: string): string {
  return name.replace(/Cirlce/g, 'Circle');
}
/**
 * Leaves out the Debian logo, which is under copyleft terms (LGPL-3.0-or-later
 * or CC-BY-SA-3.0). The icons that stay are not all MIT: the Android logo is
 * CC BY 3.0, so its attribution in the package's README.notice.md and LICENSE
 * must be kept.
 */
function isNotGentlefaceDebian(path: string): boolean {
  return !path.endsWith('/brand-debian.svg');
}
