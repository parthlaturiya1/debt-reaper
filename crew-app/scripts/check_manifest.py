"""Parse crew-app/app.json with Kiro Crew's own manifest parser (read-only, offline).

Run with the Python that ships with Kiro Crew, from the repo root:
  <KiroCrew>\\resources\\backend-dist\\kirocrew-backend\\python.exe crew-app/scripts/check_manifest.py
"""
import json
from kiro_crew.apps.manifest import AppManifest, cron_permission_error

m = AppManifest.from_dict(json.load(open("crew-app/app.json", encoding="utf-8")))
print("name:", m.name, "| version:", m.version)
print("crons:", [(c.name, c.cron_expr, c.enabled) for c in m.crons])
print("mcpServers:", list(m.mcpServers))
print("agents:", m.agents, "| skills:", m.skills)
print("extra (kept, not validated):", sorted(m.extra))
err = cron_permission_error(m)
print("cron permission error:", repr(err))
raise SystemExit(1 if err else 0)
