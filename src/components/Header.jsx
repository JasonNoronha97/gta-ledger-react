import { useTracker } from '../context/TrackerContext.jsx';

export function Header() {
  const { soundOn, toggleSound } = useTracker();
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95 px-[18px] pb-[10px] pt-[14px] backdrop-blur-md">
      <div className="flex flex-wrap items-baseline justify-between gap-2.5">
        <div>
          <h1 className="m-0 text-[20px] font-extrabold uppercase tracking-[0.14em]">
            LOS SANTOS <span className="text-pink">LEDGER</span>
          </h1>
          <div className="text-[11px] uppercase tracking-[0.08em] text-muted">
            Solo grind timer · Cayo → Contracts → Businesses
          </div>
        </div>
        <button
          onClick={toggleSound}
          className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] font-bold uppercase tracking-wide
            ${soundOn ? 'border-cyan text-cyan' : 'border-line text-ink'} bg-panel`}
        >
          <span className="icon text-[16px]">{soundOn ? 'notifications_active' : 'notifications_off'}</span>
          Alerts: {soundOn ? 'On' : 'Off'}
        </button>
      </div>
    </header>
  );
}
