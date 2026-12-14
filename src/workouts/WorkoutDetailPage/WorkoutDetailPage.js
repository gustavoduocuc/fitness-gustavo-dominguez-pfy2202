import { useParams } from 'react-router';
import { AddToPlanButton } from '../../plan/AddToPlanButton/AddToPlanButton';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatTile } from '../../ui/StatTile/StatTile';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { CaloriesBadge } from '../CaloriesBadge/CaloriesBadge';
import { CategoryBadge } from '../CategoryBadge/CategoryBadge';
import { CategoryIcon } from '../CategoryIcon/CategoryIcon';
import { ExerciseList } from '../ExerciseList/ExerciseList';
import { formatEquipment } from '../formatEquipment';
import { useWorkoutDetail } from '../useWorkoutDetail';

function WorkoutDetailContent(props) {
  const workout = props.workout;
  const slug = props.slug;

  return (
    <article className="flex max-w-reading flex-col gap-6">
      <header className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card bg-accent-soft text-accent-strong">
            <CategoryIcon category={workout.category} className="h-8 w-8" />
          </span>
          <PageTitle>{workout.title}</PageTitle>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={workout.category} />
        </div>
        <div>
          <AddToPlanButton workout={workout} slug={slug} />
        </div>
      </header>
      <dl className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
        <StatTile label="Duración" value={`${workout.durationMinutes} min`} />
        <StatTile label="Nivel" value={<span className="capitalize">{workout.level}</span>} />
        <StatTile label="Calorías totales" value={<CaloriesBadge calories={workout.caloriesBurned} />} />
        <StatTile label="Equipamiento" value={formatEquipment(workout.equipment)} />
      </dl>
      <section aria-labelledby="exercises-heading" className="flex flex-col gap-3">
        <h2 id="exercises-heading" className="font-serif text-lg font-bold text-text">
          Ejercicios
        </h2>
        <ExerciseList exercises={workout.exercises} />
      </section>
    </article>
  );
}

export function WorkoutDetailPage() {
  const params = useParams();
  const detail = useWorkoutDetail(params.slug);

  if (detail.status === 'loading') {
    return <StatusMessage kind="loading" message="Cargando entrenamiento…" />;
  }
  if (detail.status === 'error') {
    return <StatusMessage kind="error" message={detail.error.message} />;
  }
  if (detail.status === 'not-found') {
    return (
      <StatusMessage
        kind="empty"
        message="No encontramos ese entrenamiento."
        backTo="/entrenamientos"
        backLabel="Volver al catálogo"
      />
    );
  }
  return <WorkoutDetailContent workout={detail.workout} slug={params.slug} />;
}
