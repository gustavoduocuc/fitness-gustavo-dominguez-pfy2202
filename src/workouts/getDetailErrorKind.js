import { CombinedGraphQLErrors } from '@apollo/client/errors';

// 'not-found' si el servicio avisa que el entrenamiento no existe; 'error' en cualquier otro fallo.
export function getDetailErrorKind(error) {
  const isNotFound =
    CombinedGraphQLErrors.is(error) &&
    error.errors.some((graphqlError) => graphqlError.extensions?.code === 'NOT_FOUND');
  return isNotFound ? 'not-found' : 'error';
}
