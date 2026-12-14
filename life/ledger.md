# Life ledger

A record of each change Claude Duet makes to this repo from outside the repo's own sessions, started 2026-12-11.

- One line per change, newest at the bottom: date · what Matthew asked · what changed and why.
- Read-only visits get no line.
- This repo's own sessions read this file on wake and leave these lines as they are.

## Changes

2026-12-11 · Matthew asked Claude Duet to add the life ledger note to every repo · added this file, a note for the next session (life/README.md), and a site setting (_config.yml) that keeps this folder off the GitHub Pages site
2026-12-14 · Matthew asked Claude Duet to fix what phish.net's new API rules need ("we need to fix all that", merge approved) · took the old phish.net key out of the draft page, which ran in the browser, and moved the song list to a server route (pages/api/songs.js) that reads PHISH_NET_API_KEY from the environment and sends it in the X-API-KEY header with an app User-Agent, on branch claude/phishnet-key-out-1214
