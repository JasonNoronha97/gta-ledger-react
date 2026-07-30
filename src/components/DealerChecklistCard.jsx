import { useTracker } from '../context/TrackerContext.jsx';
import { formatISTLabel } from '../lib/time.js';
import { Checkbox } from './ui/Checkbox.jsx';
import { CooldownPill } from './CooldownPill.jsx';

export function DealerChecklistCard({ activity: a }) {
  const { entries, toggleDealer } = useTracker();
  const entry = entries[a.id] || {};
  const dealers = entry.dealers || [false, false, false];
  const locked = !!entry.lockedUntil;

  return (
    <div className={`flex flex-col rounded-xl border border-line border-l-[3px] bg-panel p-3.5 ${locked ? 'border-l-warn' : 'border-l-idle'}`}>
      <div className="flex items-start justify-between gap-1.5">
        <div className="text-[14px] font-bold">{a.name}</div>
        <div className="whitespace-nowrap text-[11px] font-bold text-cyan">{a.payout}</div>
      </div>
      <div className="mt-0.5 text-[11px] text-muted">{a.note}</div>

      <div className="mt-3 flex overflow-hidden rounded-lg border border-line">
        {['D1', 'D2', 'D3'].map((label, i) => (
          <label
            key={label}
            className={`flex flex-1 flex-col items-center justify-center gap-1.5 border-r border-line py-2.5 text-[12px] font-bold uppercase tracking-wide last:border-r-0
              ${dealers[i] ? 'bg-ready/10' : ''} ${locked ? 'text-muted' : 'cursor-pointer text-ink'}`}
          >
            <Checkbox
              checked={dealers[i]}
              disabled={locked}
              onCheckedChange={(checked) => toggleDealer(a, i, !!checked)}
            />
            {label}
          </label>
        ))}
      </div>

      <div className="mt-3 flex flex-1 items-end">
        {locked && <CooldownPill label={formatISTLabel(entry.lockedUntil)} className="text-[10px]" />}
      </div>
    </div>
  );
}
