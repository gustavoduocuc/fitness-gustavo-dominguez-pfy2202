import { CategoryIcon } from '../CategoryIcon/CategoryIcon';

const badgeClass =
  'inline-flex items-center gap-1.5 rounded-pill bg-accent-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-accent-strong';

export function CategoryBadge(props) {
  return (
    <span className={badgeClass}>
      <CategoryIcon category={props.category} className="h-4 w-4 shrink-0" />
      <span>{props.category}</span>
    </span>
  );
}
