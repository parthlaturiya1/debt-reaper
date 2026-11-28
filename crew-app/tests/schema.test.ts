import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Checks app.json against the keys and rules read from the installed Kiro Crew 0.13.1
// (kiro_crew/apps/manifest.py and manifest_sections.py). See docs/verification/k2-report.md.
const KNOWN = ['name', 'version', 'displayName', 'description', 'author', 'license', 'minKiroCrewVersion', 'signer', 'signature', 'agents', 'skills', 'sops', 'mcpServers', 'config_keys', 'crons', 'ui', 'backend', 'permissions', 'setup', 'tags', 'jobFamilies', 'platform', 'dependencies', 'publishProvider', 'notifications', 'contributes', 'l10n', 'desktop', 'agentTools', 'credentialMasks', 'agentReadOnlyDirs'];
// Store-page keys that real shipped apps (personal-shopper, mochi) also carry; Kiro Crew keeps them as extras.
const STORE = ['highlights', 'defaultEnabled', 'useCases', 'configuration', 'screenshots', 'heroImage', 'iconPath'];
const CRON_KEYS = ['name', 'every', 'cron_expr', 'agent', 'message', 'command', 'script', 'agent_sequence', 'env', 'persistent_session', 'silent', 'timezone', 'skip_dates', 'timeout', 'timeout_secs', 'strict_schedule', 'folder', 'enabled'];
const app = JSON.parse(readFileSync('crew-app/app.json', 'utf8'));

describe('app.json matches the real Kiro Crew manifest', () => {
  it('uses only known top-level keys', () => {
    expect(Object.keys(app).filter((k) => !KNOWN.includes(k) && !STORE.includes(k))).toEqual([]);
  });
  it('has a kebab-case name and a numeric version', () => {
    expect(app.name).toMatch(/^[a-z0-9][a-z0-9-]*$/);
    expect(app.version).toMatch(/^\d+\.\d+\.\d+$/);
  });
  it('declares permissions.cron when it has crons, and each cron is valid', () => {
    expect(app.permissions.cron).toBe(true);
    for (const c of app.crons) {
      expect(Object.keys(c).filter((k) => !CRON_KEYS.includes(k))).toEqual([]);
      expect(Boolean(c.every) !== Boolean(c.cron_expr)).toBe(true);
      expect(c.message || c.command || c.script).toBeTruthy();
    }
  });
  it('ships every file it points to, and no placeholder paths', () => {
    for (const f of [...app.agents, ...app.skills.map((s: string) => `${s}/SKILL.md`)]) expect(existsSync(`crew-app/${f}`)).toBe(true);
    for (const s of Object.values(app.mcpServers) as { command: string; args: string[] }[]) {
      expect(s.command).toBe('python3');
      expect(existsSync(`crew-app/${s.args[0]}`)).toBe(true);
    }
    expect(JSON.stringify(app) + readFileSync('crew-app/agents/reaper.json', 'utf8')).not.toContain('__REPO__');
  });
  it('ships the bundled servers it launches', () => {
    for (const n of ['reaper-mcp', 'watch-mcp']) expect(existsSync(`crew-app/mcp/dist/${n}.mjs`)).toBe(true);
    expect(existsSync('crew-app/demo-data.csv')).toBe(true);
  });
});
