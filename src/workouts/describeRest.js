export function describeRest(seconds) {
  if (seconds === 0) {
    return 'Sin descanso';
  }
  return `Descanso ${seconds} s`;
}
