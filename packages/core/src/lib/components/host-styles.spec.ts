import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideNgGlyphs } from '../providers/glyph.provider';
import { provideIcons } from '../providers/icon.provider';
import { NgGlyph } from './glyph/glyph.component';
import { NgIconStack } from './icon-stack/icon-stack.component';
import { NgIcon } from './icon/icon.component';

const square = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="currentColor"></rect></svg>`;

@Component({
  imports: [NgIcon, NgGlyph, NgIconStack],
  template: `
    <p style="font-size: 16px; line-height: 24px">
      text <ng-icon name="square" class="aligned" />
    </p>
    <ng-glyph name="square" size="30px" />
    <ng-icon-stack size="24px"><ng-icon name="square" /></ng-icon-stack>
  `,
})
class HostStylesTest {}

// The host styles sit in `@layer ng-icon` so that a global stylesheet can
// override them without !important. https://github.com/ng-icons/ng-icons/issues/146
describe('host styles', () => {
  let globalStyles: HTMLStyleElement | undefined;
  let nativeElement: HTMLElement;

  async function render(css?: string) {
    if (css) {
      globalStyles = document.createElement('style');
      globalStyles.textContent = css;
      document.head.append(globalStyles);
    }

    await TestBed.configureTestingModule({
      imports: [HostStylesTest],
      providers: [
        provideIcons({ square }),
        provideNgGlyphs({ name: 'glyphs', baseClass: 'glyphs' }),
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(HostStylesTest);
    fixture.detectChanges();
    nativeElement = fixture.nativeElement;
  }

  const styleOf = (selector: string) =>
    getComputedStyle(nativeElement.querySelector(selector)!);

  afterEach(() => {
    TestBed.resetTestingModule();
    globalStyles?.remove();
    globalStyles = undefined;
  });

  describe('with no global styles', () => {
    beforeEach(() => render());

    it.each([
      [
        'p > ng-icon',
        { display: 'inline-block', width: '16px', overflow: 'hidden' },
      ],
      [
        'ng-glyph',
        { display: 'inline-block', width: '30px', overflow: 'hidden' },
      ],
      ['ng-icon-stack', { display: 'inline-flex', width: '24px' }],
    ])('applies the %s host defaults', (selector, defaults) => {
      expect(styleOf(selector)).toMatchObject(defaults);
    });

    it('positions the stacked icons absolutely', () => {
      expect(styleOf('ng-icon-stack > ng-icon').position).toBe('absolute');
    });
  });

  // Unlayered, as in a plain global stylesheet, and in a layer declared after
  // `ng-icon`, as Tailwind 4 utilities are once `@layer ng-icon;` comes first.
  describe.each([
    ['an unlayered', (rules: string) => rules],
    [
      'a later layered',
      (rules: string) =>
        `@layer ng-icon, utilities; @layer utilities { ${rules} }`,
    ],
  ])('%s global stylesheet', (_, wrap) => {
    beforeEach(() =>
      render(
        wrap(`
          ng-icon, ng-glyph, ng-icon-stack { display: block; width: 10px; overflow: visible; }
          ng-icon-stack { position: absolute; }
          ng-icon-stack > ng-icon { position: static; }
        `),
      ),
    );

    it.each(['p > ng-icon', 'ng-glyph', 'ng-icon-stack'])(
      'overrides the %s host',
      selector => {
        expect(styleOf(selector)).toMatchObject({
          display: 'block',
          width: '10px',
          overflow: 'visible',
        });
      },
    );

    it('overrides the stack host position', () => {
      expect(styleOf('ng-icon-stack').position).toBe('absolute');
    });

    it('keeps the stacked icons absolutely positioned', () => {
      expect(styleOf('ng-icon-stack > ng-icon').position).toBe('absolute');
    });
  });

  // A glyphset's stylesheet sets its own font-size on the base class, outside
  // any layer, as material-symbols does.
  it('sizes the glyph from its size input over the base class', async () => {
    await render(`.glyphs { font-size: 24px; }`);

    expect(styleOf('ng-glyph').fontSize).toBe('30px');
  });

  it('keeps the svg filling the host when the host is aligned', async () => {
    await render(`.aligned { vertical-align: middle; line-height: 24px; }`);

    const host = nativeElement.querySelector('p > ng-icon')!;
    const svg = host.querySelector('svg')!;

    const hostBox = host.getBoundingClientRect();
    const svgBox = svg.getBoundingClientRect();

    expect(getComputedStyle(host).verticalAlign).toBe('middle');
    expect(svgBox.top).toBeCloseTo(hostBox.top);
    expect(svgBox.width).toBeCloseTo(hostBox.width);
    expect(svgBox.height).toBeCloseTo(hostBox.height);
  });

  // Tailwind's preflight makes every svg a block, in its `base` layer.
  it('keeps an inline host in its line of text', async () => {
    await render(`
      @layer base { svg { display: block; } }
      .aligned { display: inline; }
    `);

    const paragraph = nativeElement.querySelector('p')!;

    expect(paragraph.getBoundingClientRect().height).toBe(24);
  });
});
