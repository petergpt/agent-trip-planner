# Codex Trip Planner 2026

A static trip-planner template for comparing several multi-city itinerary options. It renders a route map, option selector, calendar, flight steps, baggage/connection notes, and estimated totals without a build step.

## What To Open

Open `index.html` in a browser. The page loads:

- `trip-data.js` for destinations, dates, labels, estimates, and itinerary rows.
- Leaflet from a CDN for the map.
- OpenStreetMap tiles for map imagery.

An internet connection is needed for the map tiles and outbound flight-search links.

## If You Clone This In Codex

Start here:

1. Read `AGENTS.md` for the agent workflow.
2. Open `trip-data.js` and identify the sample trip structure.
3. Ask or infer the new trip goal: traveler region, start/end cities, date range, must-visit stops, budget sensitivity, baggage assumptions, and any anchor events.
4. Research the current travel facts before editing the data.
5. Edit `trip-data.js`, not the UI, for ordinary itinerary changes.
6. Open `index.html` and test every option on desktop and mobile.

## Data Files

`trip-data.js` is the source of truth for trip content.

Edit these fields first:

- `places`: map labels and latitude/longitude pairs.
- `hotelEstimate`: per-night hotel estimate used in totals.
- `anchorEventDate`: optional highlighted date on the calendar.
- `connectionNotes`: optional extra connection text keyed by the exact flight detail string.
- `copy`: visible labels, entry-check links, stay labels, and locale.
- `options`: the itinerary choices.

Each item in `options` has this shape:

- `id`, `name`, `range`, `total`: option button content and base flight subtotal.
- `route`: ordered city keys from `places`.
- `months`: months to render as `YYYY-MM`.
- `stays`: `[startDate, endDate, stayType]`, inclusive.
- `travels`: `[date, shortRouteLabel]`.
- `flights`: `[displayDate, routeTitle, detail, price, note, url]`.

Keep `route`, `travels`, and `flights` in the same leg order. If an itinerary has five route legs, it should normally have five travel entries and five flight entries.

## Display Rules

Flight rows should be transparent rather than overconfident:

- `detail` should include airline, times, airport codes, and stop count.
- `note` should explain baggage, fare class, or uncertainty.
- `price` should show the visible estimate or quote currency.
- Use words like `estimate` in `note` unless the fare is booked or captured from a same-day quote.
- If a route is plausible but not verified for the exact future date, say so in the note.

The option total shown in the UI is `option.total` plus estimated hotel nights for the configured hotel city. If you change hotel logic, update both the data and README.

## Flight Data Standard

Treat the included flight rows as sample format, not evergreen truth. Before publishing a new itinerary:

- Validate every leg for the exact route and date.
- Confirm airport codes, departure/arrival times, airline, stops, and overnight markers.
- Confirm baggage assumptions separately from base fare.
- Use current flight-search or airline pages for each leg, then update `price`, `detail`, `note`, and `url`.
- Keep prices labelled as estimates unless you have a booked fare or preserved same-day quote.

## QA Checklist

- Run `node --check trip-data.js`.
- Run a syntax check on the inline script in `index.html`.
- Open the page in a desktop viewport and a mobile viewport.
- Click every option button and confirm the map, calendar, steps, and total update.
- Check that no sensitive names, source-itinerary references, or language variants remain before publishing.

## Publishing

This repository intentionally does not include a deployment-specific `CNAME`. Add one only in a deployment branch if your host needs it.

Add a license file before publishing publicly.
