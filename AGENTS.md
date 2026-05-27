# Codex Trip Planner Agent Guide

## Scope

Work only in this anonymized planner unless the user explicitly names another folder. Do not pull context, destinations, names, dates, airport codes, events, or assumptions from any source itinerary.

## Goal

Keep this project reusable as a static open-source trip planner. Preserve the UI shape unless the user asks for a redesign. For ordinary trip changes, edit `trip-data.js` first and treat `index.html` as rendering code.

## After Clone: What Codex Should Do

1. Read `README.md`, `AGENTS.md`, and `trip-data.js`.
2. Identify the requested planning goal:
   - traveler start/end region
   - month or exact date window
   - required cities or countries
   - number of options to compare
   - baggage assumptions
   - budget sensitivity
   - passport/visa or entry constraints
   - fixed events or must-arrive-by dates
3. Build a proposed route shape before editing.
4. Research live travel facts.
5. Edit `trip-data.js`.
6. Validate the rendered planner in a browser.
7. Run privacy/source-itinerary scans before signoff.

## Data Ownership

Use `trip-data.js` for:

- city labels and coordinates
- visible copy
- entry-check links
- stay labels
- hotel estimates
- route options
- flight rows
- flight-search URLs

Use `index.html` for:

- layout
- rendering logic
- map rendering
- responsive styling
- interaction behavior

Only change `index.html` when the UI behavior or display format needs to change.

## Flight Research Protocol

When updating flights, validate each leg as current travel data. Do not rely on static snippets alone.

1. Search the exact origin, destination, and date.
2. Use a real browser for dynamic flight-search pages. Prefer Chrome when user cookies, region, existing tabs, or logged-in travel sites matter.
3. Use Computer Use when a site only reveals important information through visual UI, popovers, filters, calendar controls, or interactions that normal page text does not expose.
4. Use a browser screenshot or DOM inspection to confirm what is actually shown before copying times or prices.
5. Cross-check important claims on airline, airport, route, or flight-status pages when possible.
6. Record uncertainty in the displayed `note` field rather than hiding it.

### Chrome

Use Chrome for:

- Google Flights or airline pages that depend on profile, location, cookies, or existing tabs.
- Flight-search pages where a normal HTTP fetch produces incomplete or misleading content.
- Opening each outbound flight link from the planner and confirming it searches the intended route/date.

When using Chrome, keep the work read-only unless the user explicitly asks to book, log in, save, or submit something.

### Computer Use

Use Computer Use for:

- Visual validation of dynamic travel pages when text extraction is incomplete.
- Date-picker, filter, baggage, fare-family, or stop-count UI that needs clicking.
- Checking that the rendered local planner is visually correct in a real app window when requested.

Do not use Computer Use to book, submit forms, log in, or change account data without explicit user approval at the moment of action.

## Flight Row Standard

Each `flights` row is:

```js
[displayDate, routeTitle, detail, price, note, url]
```

Use this display style:

- `displayDate`: short human date, such as `Tue 15 Sep`.
- `routeTitle`: city names, such as `Paris -> Stockholm`.
- `detail`: `Airline, departure-arrival, ORIGIN-DEST, nonstop` or `Airline, departure-arrival, ORIGIN-DEST, 1 stop XXX`.
- `price`: visible estimate or quote, with currency.
- `note`: baggage, fare class, quote status, or uncertainty.
- `url`: an exact flight-search or airline page for that route/date.

If the data is not fully verified for the exact date, write that into `note`, for example:

```js
"Route verified; schedule/fare estimate needs same-day recheck"
```

## What Counts As Validated

A flight row is validated only when the agent has checked:

- route direction
- date
- airport codes
- local departure and arrival times
- airline or operating carrier
- stop count and connection airport
- overnight marker when applicable
- baggage assumption
- currency
- quote date or estimate status

If any of these are missing, keep the row but label the missing piece in `note`.

## Privacy Cleanup

Before signoff, scan for:

- Cyrillic or non-English translation remnants unless the project intentionally supports that language.
- Source-itinerary destination names, airport codes, dates, event names, and visa references.
- Personal folder names, sensitive deployment domains, or notes that reveal the source planner.

Suggested scan:

```bash
rg -n -P "\\p{Cyrillic}|SOURCE_CITY|SOURCE_AIRPORT|SOURCE_EVENT|SOURCE_FOLDER|SOURCE_DOMAIN" .
```

Also search for any specific source terms the user named during the task.

## Verification

Baseline:

```bash
node --check trip-data.js
python3 - <<'PY'
from pathlib import Path
html = Path('index.html').read_text()
script = html.split('<script>\n', 1)[1].rsplit('\n  </script>', 1)[0]
Path('/tmp/codex-trip-planner-script.js').write_text(script)
PY
node --check /tmp/codex-trip-planner-script.js
```

Browser QA:

- Open `index.html`.
- Confirm the title renders.
- Click every option button.
- Confirm each option keeps the same number of route legs, travel rows, and flight rows.
- Confirm all flight links open useful route/date searches.
- Capture desktop and mobile screenshots when changing UI or data display.
- Confirm no overlapping text in option buttons, map steps, calendar cells, or flight rows.

## Final Response

Report:

- files changed
- whether language-remnant and source-itinerary scans were clean
- whether Chrome, Computer Use, or another browser was used for validation
- any flight rows that remain estimates or need live recheck
