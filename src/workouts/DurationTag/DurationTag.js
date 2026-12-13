const tagClass = 'inline-flex items-center text-sm font-medium text-muted';

export function DurationTag(props) {
  return <span className={tagClass}>{props.minutes} min</span>;
}
