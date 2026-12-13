import { useQuery } from '@apollo/client/react';
import { GET_WORKOUT_DETAIL } from '../graphql/queries';
import { getDetailErrorKind } from './getDetailErrorKind';

// Expone el estado de la consulta con nombres de dominio: loading, error, not-found o success.
export function useWorkoutDetail(slug) {
  const result = useQuery(GET_WORKOUT_DETAIL, { variables: { slug } });

  if (result.error) {
    return { status: getDetailErrorKind(result.error), workout: null, error: result.error };
  }
  if (result.data?.workoutDetail) {
    return { status: 'success', workout: result.data.workoutDetail, error: null };
  }
  return { status: 'loading', workout: null, error: null };
}
