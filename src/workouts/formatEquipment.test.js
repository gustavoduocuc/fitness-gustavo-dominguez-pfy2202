import { formatEquipment } from './formatEquipment';

describe('The Equipment Formatter', () => {
  it('joins the equipment names with commas', () => {
    expect(formatEquipment(['mancuernas', 'colchoneta'])).toBe('mancuernas, colchoneta');
  });

  it('says no equipment is needed when the list is empty', () => {
    expect(formatEquipment([])).toBe('Sin equipamiento');
  });
});
