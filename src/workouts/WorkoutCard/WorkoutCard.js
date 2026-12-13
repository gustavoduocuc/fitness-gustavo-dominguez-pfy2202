import { Link } from 'react-router';
import { Card } from '../../ui/Card/Card';
import { focusRingClass } from '../../ui/focusRing';
import { CategoryBadge } from '../CategoryBadge/CategoryBadge';
import { DurationTag } from '../DurationTag/DurationTag';

const linkClass = `block h-full rounded-card p-4 transition-colors duration-200 hover:bg-accent-soft ${focusRingClass}`;
const titleClass = 'font-serif text-lg font-bold text-text';

export function WorkoutCard(props) {
  const workout = props.workout;

  return (
    <Card as="article" className="h-full">
      <Link className={linkClass} to={`/entrenamientos/${workout.slug}`}>
        <h2 className={titleClass}>{workout.title}</h2>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <CategoryBadge category={workout.category} />
          <DurationTag minutes={workout.durationMinutes} />
        </div>
      </Link>
    </Card>
  );
}
