import * as fillIcons from '../fill/src/index';
import * as outlineIcons from './index';

const OUTLINE_COUNT = 2012;
const HARDCODED = /(fill|stroke)="(?!none|currentColor)[^"]+"/;
const ACTIVE_CONTENT =
  /<script|<foreignObject|\son[a-z]+\s*=|javascript:|data:text\/html/i;

const outlineNames = Object.keys(outlineIcons).sort();
const fillNames = Object.keys(fillIcons).sort();

describe('Neural Icons', () => {
  it('exports exactly the reviewed outline and fill pairs', () => {
    expect(outlineNames).toHaveLength(OUTLINE_COUNT);
    expect(fillNames).toHaveLength(OUTLINE_COUNT);
    expect(outlineNames.map(name => `${name}Fill`).sort()).toEqual(fillNames);
  });

  it.each([
    ['outline', outlineIcons as Record<string, string>],
    ['fill', fillIcons as Record<string, string>],
  ])('has scalable, themeable and inert %s icons', (_variant, icons) => {
    const offenders = Object.entries(icons).filter(([, svg]) => {
      const root = /^<svg [^>]*>/.exec(svg)?.[0];
      return (
        !root ||
        !root.includes('viewBox="0 0 24 24"') ||
        / (width|height)=/.test(root) ||
        HARDCODED.test(svg) ||
        ACTIVE_CONTENT.test(svg) ||
        (svg.includes('stroke-width') &&
          !svg.includes('var(--ng-icon__stroke-width'))
      );
    });
    expect(offenders.map(([name]) => name)).toEqual([]);
  });
});
