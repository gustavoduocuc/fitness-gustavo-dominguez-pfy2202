import { useState } from 'react';
import { useRemoteData } from '../../api/useRemoteData';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { filterWorkouts } from '../filterWorkouts';
import { listCategoriesFromWorkouts } from '../listCategoriesFromWorkouts';
import { WorkoutCard } from '../WorkoutCard/WorkoutCard';
import { WorkoutFilters } from '../WorkoutFilters/WorkoutFilters';
import { listWorkouts } from '../workoutsApi';

function listDurationsFromWorkouts(workouts) {
  return [...new Set(workouts.map((workout) => String(workout.durationMinutes)))].sort(
    function compareDurations(left, right) {
      return Number(left) - Number(right);
    }
  );
}

function WorkoutCatalog(props) {
  const remote = props.remote;
  const filters = props.filters;
  const onCategoryChange = props.onCategoryChange;
  const onDurationChange = props.onDurationChange;

  if (remote.status === 'loading') {
    return <StatusMessage kind="loading" message="Cargando entrenamientos…" />;
  }
  if (remote.status === 'error') {
    return <StatusMessage kind="error" message={remote.error.message} />;
  }
  if (remote.status === 'empty') {
    return <StatusMessage kind="empty" message="Aún no hay entrenamientos en el catálogo." />;
  }

  const workouts = filterWorkouts(remote.data, filters);
  const categories = listCategoriesFromWorkouts(remote.data);
  const durations = listDurationsFromWorkouts(remote.data);

  return (
    <>
      <WorkoutFilters
        categories={categories}
        durations={durations}
        category={filters.category}
        durationMinutes={filters.durationMinutes}
        onCategoryChange={onCategoryChange}
        onDurationChange={onDurationChange}
      />
      {workouts.length === 0 ? (
        <StatusMessage kind="empty" message="Ningún entrenamiento coincide con los filtros." />
      ) : (
        <ul aria-label="Entrenamientos" className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {workouts.map(function renderCard(workout) {
            return (
              <li key={workout.id}>
                <WorkoutCard workout={workout} />
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

export function WorkoutsPage() {
  const remote = useRemoteData(function loadWorkouts(signal) {
    return listWorkouts(signal);
  }, []);
  const [filters, setFilters] = useState({ category: '', durationMinutes: '' });

  function handleCategoryChange(category) {
    setFilters(function updateCategory(previous) {
      return { ...previous, category };
    });
  }

  function handleDurationChange(durationMinutes) {
    setFilters(function updateDuration(previous) {
      return { ...previous, durationMinutes };
    });
  }

  return (
    <section className="flex flex-col gap-section">
      <PageTitle>Entrenamientos</PageTitle>
      <p className="text-base leading-relaxed text-muted">
        Explora sesiones por categoría y duración para armar tu próxima rutina.
      </p>
      <WorkoutCatalog
        remote={remote}
        filters={filters}
        onCategoryChange={handleCategoryChange}
        onDurationChange={handleDurationChange}
      />
    </section>
  );
}
