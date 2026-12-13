import { useRemoteData } from '../../api/useRemoteData';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { TextLink } from '../../ui/TextLink/TextLink';
import { pickFeaturedWorkouts } from '../../workouts/pickFeaturedWorkouts';
import { WorkoutCard } from '../../workouts/WorkoutCard/WorkoutCard';
import { listWorkouts } from '../../workouts/workoutsApi';

function FeaturedWorkouts(props) {
  const remote = props.remote;

  if (remote.status === 'loading') {
    return <StatusMessage kind="loading" message="Cargando destacados…" />;
  }
  if (remote.status === 'error') {
    return <StatusMessage kind="error" message={remote.error.message} />;
  }
  if (remote.status === 'empty') {
    return <StatusMessage kind="empty" message="Aún no hay entrenamientos destacados." />;
  }

  const featured = pickFeaturedWorkouts(remote.data);

  return (
    <ul aria-label="Destacados" className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {featured.map(function renderCard(workout) {
        return (
          <li key={workout.id}>
            <WorkoutCard workout={workout} />
          </li>
        );
      })}
    </ul>
  );
}

export function HomePage() {
  const remote = useRemoteData(function loadWorkouts(signal) {
    return listWorkouts(signal);
  }, []);

  return (
    <section className="flex flex-col gap-section">
      <div className="flex max-w-reading flex-col items-start gap-3">
        <PageTitle>Seguimiento de entrenamientos</PageTitle>
        <p className="text-base leading-relaxed text-muted">
          Registra tus sesiones y sigue tu progreso semana a semana. Empieza con estos destacados o
          explora el catálogo completo.
        </p>
        <TextLink to="/entrenamientos">Ver todos los entrenamientos</TextLink>
      </div>
      <FeaturedWorkouts remote={remote} />
    </section>
  );
}
