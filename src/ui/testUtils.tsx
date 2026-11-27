import { render } from '@testing-library/react';
import axe from 'axe-core';
import { App } from '../app/App';

export function setReducedMotion(on: boolean): void {
  window.matchMedia = ((query: string) => ({
    matches: on && query.includes('prefers-reduced-motion'),
    media: query, onchange: null,
    addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

export function renderApp() {
  localStorage.clear();
  return render(<App intro={false} />);
}

/** axe in jsdom. color-contrast needs real layout, so the palette script checks contrast instead. */
export async function violations(container: Element): Promise<string[]> {
  const res = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  return res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
}
