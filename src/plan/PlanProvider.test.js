import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PlanProvider } from './PlanProvider';
import { usePlan } from './usePlan';
import { PLAN_STORAGE_KEY } from './planStorage';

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
  it('starts empty and shows the workout after adding it', () => {
    render(
      <PlanProvider>
        <PlanProbe />
      </PlanProvider>
    );

    expect(screen.getByText('count:0')).toBeInTheDocument();
    expect(screen.getByText('has:false')).toBeInTheDocument();

    userEvent.click(screen.getByRole('button', { name: 'add' }));

    expect(screen.getByText('count:1')).toBeInTheDocument();
    expect(screen.getByText('has:true')).toBeInTheDocument();
    expect(screen.getByText('Carrera suave:false')).toBeInTheDocument();
  });

  it('tells the caller when the plan is used outside its provider', () => {
    function Broken() {
      usePlan();
      return null;
    }

    expect(function renderBroken() {
      render(<Broken />);
    }).toThrow('usePlan debe usarse dentro de PlanProvider');
  });

  it('restores items and completion after remount', () => {
    const view = render(
      <PlanProvider>
        <PlanProbe />
      </PlanProvider>
    );

    userEvent.click(screen.getByRole('button', { name: 'add' }));
    userEvent.click(screen.getByRole('button', { name: 'toggle' }));

    expect(screen.getByText('Carrera suave:true')).toBeInTheDocument();

    view.unmount();

    render(
      <PlanProvider>
        <PlanProbe />
      </PlanProvider>
    );

    expect(screen.getByText('count:1')).toBeInTheDocument();
    expect(screen.getByText('Carrera suave:true')).toBeInTheDocument();
  });

  it('starts empty when localStorage is corrupt', () => {
    localStorage.setItem(PLAN_STORAGE_KEY, '{broken');

    render(
      <PlanProvider>
        <PlanProbe />
      </PlanProvider>
    );

    expect(screen.getByText('count:0')).toBeInTheDocument();

    userEvent.click(screen.getByRole('button', { name: 'add' }));

    expect(screen.getByText('count:1')).toBeInTheDocument();
  });
});
