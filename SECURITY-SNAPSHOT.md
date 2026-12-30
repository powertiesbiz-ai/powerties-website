# Security checklist snapshot

`security-checklist.js` is a generated, versioned snapshot copied from the
private `powertiesbiz-ai/cyber-defense-lessons` repo (`security-checklist.json`)
after Keith's review. The AI Readiness quiz loads it for its seven security
questions, fix copy, and tiers, and the capture payload carries
`security_checklist_version` so each lead record names the copy that produced
its score.

Do not edit the snapshot by hand, and never make the quiz read the private
lessons repo at runtime (no token in the browser, no breakage if the repo is
unavailable, no unreviewed lesson copy reaching users). To change copy:
propose it in the weekly cyber brief, get Keith's approval, edit the JSON in
cyber-defense-lessons, bump the version, run its `export_snapshot.py` to
regenerate this file, push both repos via gh_gate, verify live quiz and one
emailed report. Full process: `SYNC.md` in cyber-defense-lessons.

Current snapshot: version 2026-12-30.1 (2026-12-30).
