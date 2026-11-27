// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../app/App';
import { REVEAL_ROW } from './reveal';
import { renderApp, violations } from './testUtils';

/** First column of every table row in product.md's mapping tables. */
function mappingRows(): Set<string> {
  const md = readFileSync('.kiro/steering/product.md', 'utf8');
  const rows = new Set<string>();
  for (const line of md.split(/\r?\n/)) {
    if (!line.startsWith('|') || /^\|\s*-/.test(line)) continue;
    rows.add(line.split('|')[1]!.trim());
  }
  return rows;
}

const notes = (c: ParentNode) => [...c.querySelectorAll<HTMLElement>('[data-note]')];

describe('Reveal mode', () => {
  it('the mapping table has a row for the annotation itself', () => {
    expect(mappingRows().has(REVEAL_ROW)).toBe(true);
  });

  it('Graveyard: every effect has a note, and every note maps to a table row', async () => {
    const { container } = renderApp();
    expect(notes(container)).toHaveLength(0);
    await userEvent.click(screen.getByRole('button', { name: /Reveal the data/ }));
    const rows = mappingRows();
    const all = notes(container);
    expect(all.length).toBeGreaterThan(15);
    for (const n of all) expect(rows.has(n.dataset.row!), `row "${n.dataset.row}" for ${n.dataset.note}`).toBe(true);
    const keys = new Set(all.map((n) => n.dataset.note));
    for (const t of container.querySelectorAll<HTMLElement>('.tomb')) {
      const id = t.dataset.id!;
      expect(keys.has(`${id}:moss`), `${id} moss`).toBe(true);
      if (Number(t.dataset.cracks) > 0) expect(keys.has(`${id}:cracks`), `${id} cracks`).toBe(true);
      if (t.querySelector('[data-ghost]')) {
        expect(keys.has(`${id}:ghost-opacity`), `${id} ghost opacity`).toBe(true);
        expect(keys.has(`${id}:ghost-height`), `${id} ghost height`).toBe(true);
      }
    }
    expect(keys.has('headline')).toBe(true);
    expect(await violations(container)).toEqual([]);
  });

  it('shows the Netflix numbers', async () => {
    const { container } = renderApp();
    await userEvent.click(screen.getByRole('button', { name: /Reveal the data/ }));
    const text = container.textContent ?? '';
    expect(text).toContain('cracks = renews in 2 d');
    expect(text).toContain('moss = $186/yr USD');
    expect(text).toContain('unused 94 d');
  });

  it('Debt Fog: fog, ground and reaper have notes that map to table rows', async () => {
    const { container } = renderApp();
    await userEvent.click(screen.getByRole('button', { name: /^Debt Fog$/ }));
    await userEvent.click(screen.getByRole('button', { name: /Reveal the data/ }));
    const rows = mappingRows();
    const all = notes(container);
    for (const n of all) expect(rows.has(n.dataset.row!), `row "${n.dataset.row}"`).toBe(true);
    const kinds = new Set(all.map((n) => n.dataset.note!.split(':')[1]));
    expect(kinds.has('fog')).toBe(true);
    expect(kinds.has('fog-strength')).toBe(true);
    expect(kinds.has('ground')).toBe(true);
    expect(kinds.has('reaper')).toBe(true);
    for (const col of container.querySelectorAll<HTMLElement>('.fog-col')) {
      const id = col.dataset.id!;
      if (col.dataset.verdict === 'TIME_BARRED') expect(all.some((n) => n.dataset.note === `${id}:fog-strength`)).toBe(true);
      if (col.dataset.verdict === 'ENFORCEABLE') expect(all.some((n) => n.dataset.note === `${id}:ground`)).toBe(true);
    }
    expect(await violations(container)).toEqual([]);
  });

  it('key R toggles it and the switch announces the count once', async () => {
    render(<App intro={false} />);
    await userEvent.keyboard('r');
    expect(screen.getByTestId('live').textContent).toMatch(/^Reveal mode on: \d+ effects, each tied to a number\.$/);
    expect(screen.getByRole('button', { name: /Reveal the data/ }).getAttribute('aria-pressed')).toBe('true');
    await userEvent.keyboard('r');
    expect(document.querySelectorAll('[data-note]')).toHaveLength(0);
  });
});
