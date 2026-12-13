export function formatEquipment(equipment) {
  if (equipment.length === 0) {
    return 'Sin equipamiento';
  }
  return equipment.join(', ');
}
