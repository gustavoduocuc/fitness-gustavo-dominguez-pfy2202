import { useEffect, useState } from 'react';
import { PlanContext } from './PlanContext';
import {
  addWorkoutToPlan,
  clearPlan,
  removeWorkoutFromPlan,
  togglePlanItemCompleted,
} from './planTransitions';
import { readPlan, writePlan } from './planStorage';
import { summarizePlan } from './summarizePlan';

export function PlanProvider(props) {
  const [items, setItems] = useState(readPlan);

  useEffect(function persistPlan() {
    writePlan(items);
  }, [items]);

  function addWorkout(workout) {
    setItems(function update(previous) {
      return addWorkoutToPlan(previous, workout);
    });
  }

  function toggleCompleted(slug) {
    setItems(function update(previous) {
      return togglePlanItemCompleted(previous, slug);
    });
  }

  function removeWorkout(slug) {
    setItems(function update(previous) {
      return removeWorkoutFromPlan(previous, slug);
    });
  }

  function clear() {
    setItems(clearPlan());
  }

  function hasWorkout(slug) {
    return items.some(function match(item) {
      return item.slug === slug;
    });
  }

  const value = {
    items,
    count: items.length,
    summary: summarizePlan(items),
    addWorkout,
    toggleCompleted,
    removeWorkout,
    clear,
    hasWorkout,
  };

  return <PlanContext.Provider value={value}>{props.children}</PlanContext.Provider>;
}
