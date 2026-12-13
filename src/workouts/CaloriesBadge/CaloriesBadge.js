const badgeClass =
  'inline-flex items-center rounded-pill bg-accent-soft px-2.5 py-1 text-sm font-semibold text-accent-strong';

export function CaloriesBadge(props) {
  return <span className={badgeClass}>{props.calories} kcal</span>;
}
