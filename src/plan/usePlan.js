import { useContext } from 'react';
import { PlanContext } from './PlanContext';

export function usePlan() {
  const plan = useContext(PlanContext);
  if (!plan) {
    throw new Error('usePlan debe usarse dentro de PlanProvider');
  }
  return plan;
}
