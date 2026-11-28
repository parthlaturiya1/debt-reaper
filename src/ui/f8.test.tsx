// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { renderApp } from './testUtils';
import { dayWord } from '../app/model';
import { readFileSync } from 'node:fs';

const css = readFileSync('src/ui/styles/app.css', 'utf8');

// F8: More menu closes on an outside click, "1 day" singular, tour end title wraps balanced.
describe('F8 small fixes', () => {
  afterEach(cleanup);
  it('More menu closes on an outside click and stays open on a click inside it', () => {
    renderApp();
    const more = screen.getByRole('button', { name: 'More' });
    fireEvent.click(more);
    expect(more.getAttribute('aria-expanded')).toBe('true');
    fireEvent.pointerDown(document.getElementById('demo-tools') as HTMLElement);
    expect(more.getAttribute('aria-expanded')).toBe('true');
    fireEvent.pointerDown(document.body);
    expect(more.getAttribute('aria-expanded')).toBe('false');
  });
  it('uses the singular for 1 day', () => {
    expect(dayWord(1)).toBe('1 day');
    expect(dayWord(0)).toBe('0 days');
    expect(document.body.textContent).not.toMatch(/\b1 days\b/);
  });
  it('tour end title and menu rules are present in the stylesheet', () => {
    expect(css).toMatch(/\.tour-end p \{ text-wrap: balance; \}/);
    expect(css).not.toMatch(/\.header-right \.toolbar \{[^}]*position: absolute/);
  });
});


