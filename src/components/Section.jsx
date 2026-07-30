import { ActivityCard } from './ActivityCard.jsx';
import { DealerChecklistCard } from './DealerChecklistCard.jsx';

export function Section({ title, activities }) {
  return (
    <div className="mx-4 mt-[22px] mb-2">
      <h2 className="mb-2.5 ml-0.5 flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-muted">
        {title}
        <span className="h-px flex-1 bg-line" />
      </h2>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map((a) =>
          a.checklist ? (
            <DealerChecklistCard key={a.id} activity={a} />
          ) : (
            <ActivityCard key={a.id} activity={a} />
          )
        )}
      </div>
    </div>
  );
}
