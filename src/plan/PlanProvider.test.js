import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PlanProvider } from './PlanProvider';
import { usePlan } from './usePlan';

function PlanProbe() {
  const plan = usePlan();
  return (
    <div>
      <p>count:{plan.count}</p>
      <p>has:{String(plan.hasWorkout('carrera-suave'))}</p>
      <ul>
        {plan.items.map(function renderItem(item) {
          return (
            <li key={item.slug}>
              {item.title}:{String(item.completed)}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={function handleAdd() {
          plan.addWorkout({
            slug: 'carrera-suave',
            title: 'Carrera suave',
            durationMinutes: 30,
            caloriesBurned: 250,
          });
        }}
      >
        add
      </button>
      <button
        type="button"
        onClick={function handleToggle() {
          plan.toggleCompleted('carrera-suave');
        }}
      >
        toggle
      </button>
    </div>
  );
}

describe('The Plan Provider', () => {
  it('starts empty and updates items after addWorkout', async () => {
    const user = userEvent.setup();
    render(
      <PlanProvider>
        <PlanProbe />
      </PlanProvider>
    );

    expect(screen.getByText('count:0')).toBeInTheDocument();
    expect(screen.getByText('has:false')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'add' }));

    expect(screen.getByText('count:1')).toBeInTheDocument();
    expect(screen.getByText('has:true')).toBeInTheDocument();
    expect(screen.getByText('Carrera suave:false')).toBeInTheDocument();
  });
});
