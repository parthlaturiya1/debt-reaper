// @vitest-environment node
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import { buildReport } from '../src/watch';

function render(report: unknown) {
  const html = readFileSync('crew-app/dashboard/view.html', 'utf8');
  const dom = new JSDOM(`<body>${html}</body>`, {
    runScripts: 'dangerously',
    beforeParse(w) {
      const subs: Record<string, (v: unknown, n: string, m: object) => void> = {};
      (w as any).kirocrew = { written_at: { reaper_report: '2026-12-01' }, subscribe: (n: string, cb: any) => { subs[n] = cb; cb(report, n, { missing: false }); } };
      (w as any).__subs = subs;
    },
  });
  return dom.window.document;
}

describe('dashboard page', () => {
  it('shows real numbers from the report and the disclaimer', () => {
    const rep = buildReport(readFileSync('demo-data.csv', 'utf8'), '2026-12-01');
    const d = render(rep);
    expect(d.getElementById('body')!.hidden).toBe(false);
    expect(d.querySelectorAll('#alerts li')).toHaveLength(2);
    expect(d.querySelectorAll('#ranked li')).toHaveLength(5);
    expect(d.getElementById('ranked')!.textContent).toContain('Netflix');
    expect(d.getElementById('annual')!.textContent).toContain('2304.52 USD');
    expect(d.getElementById('disc')!.textContent).toMatch(/Not legal advice/);
  });
  it('shows the empty state with no report, and treats names as text not markup', () => {
    expect(render(null).getElementById('empty')!.hidden).toBe(false);
    const rep = buildReport('kind,id,name,amount_minor,currency,cycle,next_renewal,last_used,accrual_date,last_payment,last_written_ack,jurisdiction\nsubscription,x,"<img src=x onerror=alert(1)>",100,USD,monthly,2026-12-02,,,,,\n', '2026-12-01');
    const d = render(rep);
    expect(d.querySelector('#alerts img')).toBeNull();
    expect(d.getElementById('alerts')!.textContent).toContain('<img');
  });
});
