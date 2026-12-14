import { Button } from '../../ui/Button/Button';
import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatTile } from '../../ui/StatTile/StatTile';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { usePlan } from '../usePlan';

function PlanSummary(props) {
  const summary = props.summary;
  return (
    <dl className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-3" aria-label="Resumen del plan">
      <StatTile label="Completados" value={`${summary.completed} / ${summary.total}`} />
      <StatTile label="Minutos" value={`${summary.minutes} min`} />
      <StatTile label="Calorías" value={`${summary.calories} kcal`} />
    </dl>
  );
}

function PlanItem(props) {
  const item = props.item;
  const plan = props.plan;

  return (
    <li className="flex flex-col gap-3 rounded-card border bg-surface p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="font-serif text-lg font-bold text-text">{item.title}</h2>
        <p className="text-sm text-muted">
          {item.durationMinutes} min · {item.caloriesBurned} kcal
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={function handleToggle() {
            plan.toggleCompleted(item.slug);
          }}
        >
          {item.completed ? 'Deshacer' : 'Marcar como hecho'}
        </Button>
        <Button
          variant="danger"
          onClick={function handleRemove() {
            plan.removeWorkout(item.slug);
          }}
        >
          Quitar
        </Button>
      </div>
    </li>
  );
}

export function MyPlanPage() {
  const plan = usePlan();

  if (plan.count === 0) {
    return (
      <section className="flex max-w-reading flex-col gap-6">
        <PageTitle>Mi plan</PageTitle>
        <StatusMessage
          kind="empty"
          message="Aún no tienes entrenamientos en tu plan."
          backTo="/entrenamientos"
          backLabel="Ir al catálogo"
        />
      </section>
    );
  }

  return (
    <section className="flex max-w-reading flex-col gap-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <PageTitle>Mi plan</PageTitle>
        <Button
          variant="danger"
          onClick={function handleClear() {
            plan.clear();
          }}
        >
          Vaciar plan
        </Button>
      </header>
      <PlanSummary summary={plan.summary} />
      <ul className="flex list-none flex-col gap-3 p-0" aria-label="Entrenamientos del plan">
        {plan.items.map(function renderItem(item) {
          return <PlanItem key={item.slug} item={item} plan={plan} />;
        })}
      </ul>
    </section>
  );
}
