import { ACTIVITIES } from '../lib/activities.js';
import { fmt } from '../lib/time.js';
import { useTracker } from '../context/TrackerContext.jsx';

export function HeroBanner() {
  const { entries, now } = useTracker();

  const timerActivities = ACTIVITIES.filter((a) => !a.disabled && !a.checklist);

  const readyList = timerActivities.filter((a) => {
    const e = entries[a.id];
    return e && e.readyAt !== null && e.readyAt !== undefined && e.readyAt - now <= 0;
  });

  let soonest = null;
  timerActivities.forEach((a) => {
    const e = entries[a.id];
    if (e && e.readyAt !== null && e.readyAt !== undefined) {
      const remaining = e.readyAt - now;
      if (remaining > 0 && (soonest === null || remaining < soonest.remaining)) {
        soonest = { a, remaining };
      }
    }
  });

  let name = 'Nothing running yet';
  let payout = 'Start a timer below the moment you launch something';
  let clock = '—';
  let clockClass = 'tabular-mono';
  let pulse = false;

  if (readyList.length > 0) {
    pulse = true;
    name = readyList.length === 1 ? readyList[0].name : `${readyList.length} activities ready`;
    payout = readyList.length === 1 ? readyList[0].payout : readyList.map((a) => a.name).join(' · ');
    clock = 'GO';
    clockClass = 'tabular-mono text-ready';
  } else if (soonest) {
    name = soonest.a.name;
    payout = soonest.a.payout;
    clock = fmt(soonest.remaining);
  }

  return (
    <div
      className={`m-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line p-5
        bg-panel [background-image:radial-gradient(120%_140%_at_0%_0%,rgba(255,46,99,.14),transparent_55%),radial-gradient(120%_140%_at_100%_0%,rgba(24,224,255,.10),transparent_55%)]
        transition-shadow duration-300 ${pulse ? 'border-ready animate-heroGlow' : ''}`}
    >
      <div>
        <div className="mb-1 text-[11px] uppercase tracking-[0.14em] text-muted">Next up</div>
        <div className="text-[22px] font-extrabold">{name}</div>
        <div className="mt-0.5 text-[13px] text-cyan">{payout}</div>
      </div>
      <div className="text-right">
        <div className={`text-[42px] font-extrabold leading-none ${clockClass}`}>{clock}</div>
      </div>
    </div>
  );
}
