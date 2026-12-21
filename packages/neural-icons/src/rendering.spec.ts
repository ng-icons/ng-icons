import { TestBed } from '@angular/core/testing';
import { NgIcon, provideIcons, type IconName } from '@ng-icons/core';
import { neuralBackpackFill } from '../fill/src/index';
import { neuralBackpack } from './index';

// The literals must be contributed to the core name map by both entry points.
const names = [
  'neuralBackpack',
  'neuralBackpackFill',
] as const satisfies readonly IconName[];

describe('Neural Icons consumer', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgIcon],
      providers: [provideIcons({ neuralBackpack, neuralBackpackFill })],
    }).compileComponents();
  });

  afterEach(() => TestBed.resetTestingModule());

  it.each(names)('renders %s with the NgIcon inputs', name => {
    const fixture = TestBed.createComponent(NgIcon);
    fixture.componentRef.setInput('name', name);
    fixture.componentRef.setInput('size', 24);
    fixture.componentRef.setInput('color', 'red');
    fixture.componentRef.setInput('strokeWidth', 2);
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;
    const svg = host.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(svg?.querySelector('path')).not.toBeNull();
    expect(host.style.getPropertyValue('--ng-icon__size')).toBe('24px');
    expect(host.style.getPropertyValue('--ng-icon__color')).toBe('red');
    expect(host.style.getPropertyValue('--ng-icon__stroke-width')).toBe('2');
    expect(svg?.getAttribute('fill')).toBe(
      name.endsWith('Fill') ? 'currentColor' : 'none',
    );
  });
});
