import { PageTitle } from '../../ui/PageTitle/PageTitle';
import { StatusMessage } from '../../ui/StatusMessage/StatusMessage';
import { usePlan } from '../usePlan';

export function MyPlanPage() {
  const plan = usePlan();

  if (plan.count === 0) {
    return (
      <div className="flex max-w-reading flex-col gap-6">
        <PageTitle>Mi plan</PageTitle>
        <StatusMessage
          kind="empty"
          message="Aún no tienes entrenamientos en tu plan."
          backTo="/entrenamientos"
          backLabel="Ir al catálogo"
        />
      </div>
    );
  }

  return (
    <div className="flex max-w-reading flex-col gap-6">
      <PageTitle>Mi plan</PageTitle>
    </div>
  );
}
