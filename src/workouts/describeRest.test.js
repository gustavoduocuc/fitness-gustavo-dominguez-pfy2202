import { describeRest } from './describeRest';

describe('The Rest Description', () => {
  it('describes the rest time in seconds', () => {
    expect(describeRest(30)).toBe('Descanso 30 s');
  });

  it('says there is no rest when the time is zero', () => {
    expect(describeRest(0)).toBe('Sin descanso');
  });
});
