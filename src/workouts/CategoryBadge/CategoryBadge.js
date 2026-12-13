const badgeClass =
  'inline-flex items-center rounded-pill bg-accent-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-accent-strong';

export function CategoryBadge(props) {
  return <span className={badgeClass}>{props.category}</span>;
}
