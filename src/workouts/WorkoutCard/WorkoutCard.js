import { Link } from 'react-router';
import { Card } from '../../ui/Card/Card';
import { focusRingClass } from '../../ui/focusRing';
import { CategoryBadge } from '../CategoryBadge/CategoryBadge';
import { CategoryIcon } from '../CategoryIcon/CategoryIcon';
import { DurationTag } from '../DurationTag/DurationTag';

const linkClass = `block h-full rounded-card p-4 transition-colors duration-200 hover:bg-accent-soft ${focusRingClass}`;
const tileClass =
  'flex h-10 w-10 shrink-0 items-center justify-center rounded-card bg-accent-soft text-accent-strong';
const titleClass = 'font-serif text-lg font-bold text-text';

export function WorkoutCard(props) {
  const workout = props.workout;

  return (
    <Card as="article" className="h-full">
      <Link className={linkClass} to={`/entrenamientos/${workout.slug}`}>
        <div className="flex items-center gap-3">
          <span className={tileClass}>
            <CategoryIcon category={workout.category} className="h-6 w-6" />
          </span>
          <h2 className={titleClass}>{workout.title}</h2>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <CategoryBadge category={workout.category} />
          <DurationTag minutes={workout.durationMinutes} />
        </div>
      </Link>
    </Card>
  );
}
