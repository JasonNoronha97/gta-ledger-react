import { Tooltip } from './ui/Tooltip.jsx';

export function LobbyBadge({ lobby, why }) {
  if (!lobby) return null;
  const isPublic = lobby === 'public';
  return (
    <Tooltip content={why}>
      <span
        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide cursor-help
          ${isPublic ? 'bg-cyan text-[#04222b] shadow-[0_0_10px_rgba(24,224,255,.35)]' : 'bg-[#2a3644] text-ink border border-line'}`}
      >
        <span className="icon text-[14px]">{isPublic ? 'public' : 'lock'}</span>
        {isPublic ? 'Public' : 'Private'}
      </span>
    </Tooltip>
  );
}
