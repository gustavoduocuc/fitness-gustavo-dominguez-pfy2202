import { useParams } from 'react-router';
import { useRemoteData } from '../../api/useRemoteData';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { CategoryBadge } from '../CategoryBadge/CategoryBadge';
import { DurationTag } from '../DurationTag/DurationTag';
import { findWorkoutBySlug } from '../findWorkoutBySlug';
import { listWorkouts } from '../workoutsApi';

function WorkoutDetailContent(props) {
  const remote = props.remote;
  const slug = props.slug;

  if (remote.status === 'loading') {
    return <StatusMessage kind="loading" message="Cargando entrenamiento…" />;
  }
  if (remote.status === 'error') {
    return <StatusMessage kind="error" message={remote.error.message} />;
  }
  if (remote.status === 'empty') {
    return (
      <StatusMessage
        kind="empty"
        message="No encontramos ese entrenamiento."
        backTo="/entrenamientos"
        backLabel="Volver al catálogo"
      />
    );
  }

  const workout = findWorkoutBySlug(remote.data, slug);
  if (!workout) {
    return (
      <StatusMessage
        kind="empty"
        message="No encontramos ese entrenamiento."
        backTo="/entrenamientos"
        backLabel="Volver al catálogo"
      />
    );
  }

  return (
    <article className="flex max-w-reading flex-col gap-4">
      <PageTitle>{workout.title}</PageTitle>
      <div className="flex flex-wrap items-center gap-2">
        <CategoryBadge category={workout.category} />
        <DurationTag minutes={workout.durationMinutes} />
        <span className="text-sm font-medium capitalize text-muted">{workout.level}</span>
      </div>
      <p className="text-base leading-relaxed text-muted">{workout.summary}</p>
      <section aria-label="Ejercicios" className="rounded-card border border-dashed border-line bg-surface p-4">
        <h2 className="font-serif text-lg font-bold text-text">Ejercicios</h2>
        <p className="mt-2 text-sm text-muted">
          El listado de ejercicios llegará en la próxima etapa.
        </p>
      </section>
    </article>
  );
}

export function WorkoutDetailPage() {
  const params = useParams();
  const remote = useRemoteData(function loadWorkouts(signal) {
    return listWorkouts(signal);
  }, []);

  return <WorkoutDetailContent remote={remote} slug={params.slug} />;
}
