"""Start one of the app's Node MCP servers: ``python3 mcp/launch.py reaper-mcp``.

Kiro Crew rewrites a relative ``.py`` launcher in app.json to its installed absolute path
(and runs it with its own Python), but does not do that for ``node``. So this small file
finds Node and runs the bundled server in ``mcp/dist/<name>.mjs``. stdin/stdout are passed
straight through, which is all an MCP stdio server needs.
"""
import os
import shutil
import subprocess
import sys
from pathlib import Path

ALLOWED = {"reaper-mcp", "watch-mcp"}


def find_node():
    found = shutil.which("node")
    if found:
        return found
    for root in (os.environ.get("ProgramFiles", r"C:\Program Files"), "/usr/local/bin", "/opt/homebrew/bin", "/usr/bin"):
        for name in ("nodejs\\node.exe", "node"):
            p = Path(root) / name
            if p.is_file():
                return str(p)
    return None


def main():
    name = sys.argv[1] if len(sys.argv) > 1 else ""
    if name not in ALLOWED:
        sys.exit("usage: launch.py reaper-mcp|watch-mcp")
    bundle = Path(__file__).resolve().parent / "dist" / (name + ".mjs")
    node = find_node()
    if not node or not bundle.is_file():
        sys.exit("Debt Reaper: Node.js or %s not found. Install Node 18+ and reinstall the app." % bundle.name)
    raise SystemExit(subprocess.call([node, str(bundle)]))


if __name__ == "__main__":
    main()
