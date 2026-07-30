import { fmt } from '../lib/time.js';
import { useTracker } from '../context/TrackerContext.jsx';
import { LobbyBadge } from './LobbyBadge.jsx';
import { SaleResupplyTag, DualPhaseTag } from './SaleResupplyTag.jsx';
import { BoostToggle } from './BoostToggle.jsx';
import { CooldownPill } from './CooldownPill.jsx';

function getStatus(entry, now) {
  if (!entry || entry.readyAt === null || entry.readyAt === undefined) return 'idle';
  return entry.readyAt - now <= 0 ? 'ready' : 'running';
}

export function ActivityCard({ activity: a }) {
  const { entries, now, startTimer, snoozeTimer, resetTimer } = useTracker();

  if (a.disabled) {
    return (
      <div className="flex flex-col rounded-xl border border-line border-l-[3px] border-l-idle bg-panel p-3.5 opacity-45">
        <div className="flex items-start justify-between gap-1.5">
          <div className="text-[14px] font-bold line-through">{a.name}</div>
          <div className="whitespace-nowrap text-[11px] font-bold text-cyan">{a.payout}</div>
        </div>
        <div className="mt-0.5 text-[11px] text-muted">{a.note}</div>
        <div className="mt-3 flex flex-1 items-end">
          <div className="text-[14px] font-semibold text-muted">Disabled</div>
        </div>
      </div>
    );
  }

  const entry = entries[a.id];
  const status = getStatus(entry, now);

  const borderClass =
    status === 'running' ? 'border-l-warn' : status === 'ready' ? 'border-l-ready bg-[#0f1f18]' : 'border-l-idle';
  const nameClass = status === 'ready' ? 'text-ready' : '';

  return (
    <div className={`flex flex-col rounded-xl border border-line border-l-[3px] bg-panel p-3.5 transition-colors ${borderClass}`}>
      <div className="flex items-start justify-between gap-1.5">
        <div className={`flex flex-wrap items-center gap-1.5 text-[14px] font-bold ${nameClass}`}>
          {a.name}
          <LobbyBadge lobby={a.lobby} why={a.lobbyWhy} />
        </div>
        <div className="whitespace-nowrap text-[11px] font-bold text-cyan">{a.payout}</div>
      </div>

      <div className="mt-0.5 text-[11px] text-muted">{a.note}</div>

      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {a.type === 'dual' ? <DualPhaseTag status={status} /> : <SaleResupplyTag type={a.type} />}
        {a.boostable && <BoostToggle activity={a} />}
      </div>

      <div className="mt-3 flex flex-1 items-end justify-between">
        {status === 'idle' && <div className="text-[14px] font-semibold text-muted">Not started</div>}
        {status === 'running' && (
          <div className="tabular-mono text-[24px] font-extrabold">{fmt(entry.readyAt - now)}</div>
        )}
        {status === 'ready' && <div className="tabular-mono text-[24px] font-extrabold text-ready">READY</div>}
      </div>

      <div className="mt-2.5 flex gap-1.5">
        {status === 'idle' && (
          <button
            onClick={() => startTimer(a)}
            className="flex-1 rounded-lg border border-cyan bg-panel2 px-2 py-2.5 text-[12px] font-bold uppercase tracking-wide text-cyan"
          >
            Start
          </button>
        )}
        {status === 'running' && (
          <>
            <CooldownPill />
            <button
              onClick={() => resetTimer(a)}
              title="Cancel timer"
              className="w-[34px] flex-none rounded-lg border border-line text-muted"
            >
              <span className="icon text-[18px]">restart_alt</span>
            </button>
          </>
        )}
        {status === 'ready' && (
          <>
            <button
              onClick={() => startTimer(a)}
              title="Mark complete and start the next cycle"
              className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-gradient-to-br from-ready to-[#1fdc82] px-2 py-2.5 text-[13px] font-bold uppercase tracking-wide text-[#04140c] shadow-[0_0_14px_rgba(61,255,160,.4)]"
            >
              <span className="icon text-[16px]">autorenew</span>
              Restart Timer
            </button>
            <button
              onClick={() => snoozeTimer(a, 5)}
              className="flex-1 rounded-lg border border-warn bg-panel2 px-2 py-2.5 text-[12px] font-bold uppercase tracking-wide text-warn"
            >
              Snooze 5m
            </button>
          </>
        )}
      </div>
    </div>
  );
}
