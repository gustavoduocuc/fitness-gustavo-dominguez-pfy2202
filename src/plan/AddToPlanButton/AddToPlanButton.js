import { Button } from '../../ui/Button/Button';
import { usePlan } from '../usePlan';

export function AddToPlanButton(props) {
  const workout = props.workout;
  const slug = props.slug;
  const plan = usePlan();
  const alreadyInPlan = plan.hasWorkout(slug);

  return (
    <Button
      variant={alreadyInPlan ? 'outline' : 'primary'}
      disabled={alreadyInPlan}
      onClick={function handleAdd() {
        plan.addWorkout({
          slug,
          title: workout.title,
          durationMinutes: workout.durationMinutes,
          caloriesBurned: workout.caloriesBurned,
        });
      }}
    >
      {alreadyInPlan ? 'En tu plan' : 'Agregar a mi plan'}
    </Button>
  );
}
