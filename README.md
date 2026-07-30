# Los Santos Ledger — React

React + Vite + Tailwind + Radix UI rebuild of the GTA Online grind tracker.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

- `src/lib/activities.js` — all activity data (edit this to add/change jobs)
- `src/lib/time.js` — timer formatting + daily 07:00 UTC reset math (IST display)
- `src/lib/storage.js` — persistence (localStorage; swap for an API if you want cross-device sync)
- `src/lib/alerts.js` — beep sound + browser Notification helpers
- `src/context/TrackerContext.jsx` — all state/actions (start, snooze, reset, boost, dealer checklist)
- `src/components/ui/` — Radix primitives (Switch, Checkbox, Tooltip) styled with Tailwind
- `src/components/` — feature components (ActivityCard, DealerChecklistCard, HeroBanner, etc.)

## Notes

- Icons are Google **Material Symbols Outlined**, loaded via the `<link>` in `index.html` and used as `<span className="icon">icon_name</span>`.
- Colors live in `tailwind.config.js` under `theme.extend.colors` (`pink`, `cyan`, `ready`, `warn`, etc.) — change the palette there.
- Notification permission is requested when you turn Alerts on in the header.
