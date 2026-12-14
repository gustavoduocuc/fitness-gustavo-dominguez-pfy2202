import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CheckboxField } from './CheckboxField';

describe('The Checkbox Field', () => {
it('ties the label to the checkbox and reports a toggle', () => {
  const onChange = jest.fn();
  render(<CheckboxField checked={false} label="Solo completadas" name="onlyCompleted" onChange={onChange} />);

  userEvent.click(screen.getByRole('checkbox', { name: 'Solo completadas' }));

  expect(onChange).toHaveBeenCalledTimes(1);
});

it('shows the box checked when the value is checked', () => {
  render(<CheckboxField checked label="Solo completadas" name="onlyCompleted" onChange={() => {}} />);

  expect(screen.getByRole('checkbox', { name: 'Solo completadas' })).toBeChecked();
});
});
