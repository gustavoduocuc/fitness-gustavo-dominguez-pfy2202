import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TextField } from './TextField';

// TODO: shows its value under the label; reports typing; is a text input unless told otherwise; explains an error.

function renderField(props = {}) {
  return render(<TextField label="Ejercicio" name="exercise" value="" onChange={() => {}} {...props} />);
}

describe('The Text Field', () => {
  it('shows its value under the label', () => {
    renderField({ value: 'Sentadilla' });

    expect(screen.getByLabelText('Ejercicio')).toHaveValue('Sentadilla');
  });

  it('reports what the person types', () => {
    const onChange = jest.fn();
    renderField({ onChange });

    userEvent.type(screen.getByLabelText('Ejercicio'), 'a');

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('is a text input unless another type is given', () => {
    renderField();

    expect(screen.getByLabelText('Ejercicio')).toHaveAttribute('type', 'text');
  });

  it('explains an error and links it to the field', () => {
    renderField({ error: 'Escribe un ejercicio' });

    const field = screen.getByLabelText('Ejercicio');

    expect(field).toBeInvalid();
    expect(field).toHaveAccessibleDescription('Escribe un ejercicio');
  });

  it('does not show an error by default', () => {
    renderField();

    expect(screen.getByLabelText('Ejercicio')).toBeValid();
  });
});
