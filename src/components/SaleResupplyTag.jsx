export function SaleResupplyTag({ type }) {
  if (type === 'sale') {
    return (
      <span className="rounded-md border border-ready/40 bg-ready/10 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-ready">
        Sale
      </span>
    );
  }
  if (type === 'resupply') {
    return (
      <span className="rounded-md border border-warn/40 bg-warn/10 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-warn">
        Resupply
      </span>
    );
  }
  return null;
}

export function DualPhaseTag({ status }) {
  if (status === 'running') {
    return (
      <span className="rounded-md border border-warn/40 bg-warn/10 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-warn">
        Resupply · Producing
      </span>
    );
  }
  if (status === 'ready') {
    return (
      <span className="rounded-md border border-ready/40 bg-ready/10 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-ready">
        Sale Ready
      </span>
    );
  }
  return (
    <span className="rounded-md border border-warn/40 bg-warn/10 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-warn">
      Resupply
    </span>
  );
}
