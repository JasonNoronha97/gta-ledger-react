export function CooldownPill({ label = 'ON COOLDOWN', className = '' }) {
  return (
    <div
      className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-warn/50 bg-warn/10 px-2 py-2.5 text-[11px] font-extrabold uppercase tracking-wide text-warn ${className}`}
    >
      <span className="h-[7px] w-[7px] rounded-full bg-warn animate-dotPulse" />
      {label}
    </div>
  );
}
