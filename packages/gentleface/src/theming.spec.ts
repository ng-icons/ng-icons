import * as lineSharpIcons from '../line-sharp/src/index';
import * as lineSoftIcons from '../line-soft/src/index';
import * as solidRoundIcons from '../solid-round/src/index';
import * as solidSharpIcons from '../solid-sharp/src/index';
import * as solidSoftIcons from '../solid-soft/src/index';
import * as lineRoundIcons from './index';

// The properties NgIcon themes against: no colour of its own, and a viewBox
// instead of intrinsic dimensions. Every Gentleface icon is a filled outline.
const ROOT =
  /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 16 16" fill="currentColor"><path d="[^"]+"><\/path><\/svg>$/;

describe.each<[string, Record<string, string>]>([
  ['', lineRoundIcons],
  ['LineSoft', lineSoftIcons],
  ['LineSharp', lineSharpIcons],
  ['SolidRound', solidRoundIcons],
  ['SolidSoft', solidSoftIcons],
  ['SolidSharp', solidSharpIcons],
])('Gentleface %s variant', (suffix, icons) => {
  it('exports every icon under its own suffix', () => {
    const expected = Object.keys(lineRoundIcons).map(name => name + suffix);

    expect(Object.keys(icons).sort()).toEqual(expected.sort());
  });

  it('takes its colour and size from NgIcon', () => {
    const offenders = Object.entries(icons)
      .filter(([, svg]) => !ROOT.test(svg))
      .map(([name]) => name);

    expect(offenders).toEqual([]);
  });

  it('leaves out the Debian logo, which is under copyleft terms', () => {
    expect(icons).not.toHaveProperty(`gentlefaceBrandDebian${suffix}`);
  });
});
