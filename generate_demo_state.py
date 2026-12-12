#!/usr/bin/env python3
"""Generate the static state snapshot used by the GitHub Pages demo."""

import json
from pathlib import Path

import gui_server


state = gui_server.build_full_state(export_report=True)
if not state["load_events"] or not state["load_events"]["ok"]:
    raise SystemExit("Could not load the demo events file.")
if not state["load_rules"] or not state["load_rules"]["ok"]:
    raise SystemExit("Could not load the demo rules file.")
if not state["detection"] or not state["detection"]["ok"]:
    raise SystemExit("Could not run demo detection.")

frontend_dir = Path("frontend")
(frontend_dir / "demo-state.json").write_text(
    json.dumps(state, ensure_ascii=False, separators=(",", ":")) + "\n",
    encoding="utf-8",
)
(frontend_dir / "incident_report.txt").write_text(state["report_text"], encoding="utf-8")

print(
    "Generated demo snapshot: "
    f"{state['load_events']['loaded']} events, "
    f"{state['load_rules']['loaded']} rules, "
    f"{state['detection']['alert_count']} alerts."
)
