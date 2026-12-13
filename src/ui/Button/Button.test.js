import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

// TODO: calls its handler on click; stays inactive when disabled; takes an accessible name; defaults to a plain button.

describe('The Button', () => {
  it('lets the person click it', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Elegir</Button>);

    userEvent.click(screen.getByRole('button', { name: 'Elegir' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not react when it is disabled', () => {
    const onClick = jest.fn();
    render(
      <Button disabled onClick={onClick}>
        Elegir
      </Button>
    );

    userEvent.click(screen.getByRole('button', { name: 'Elegir' }));

    expect(screen.getByRole('button', { name: 'Elegir' })).toBeDisabled();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('uses the accessible name it is given', () => {
    render(<Button ariaLabel="Elegir rutina de fuerza">Elegir</Button>);

    expect(screen.getByRole('button', { name: 'Elegir rutina de fuerza' })).toBeInTheDocument();
  });

  it('does not submit forms unless asked to', () => {
    render(
      <>
        <Button>Elegir</Button>
        <Button type="submit">Enviar</Button>
      </>
    );

    expect(screen.getByRole('button', { name: 'Elegir' })).toHaveAttribute('type', 'button');
    expect(screen.getByRole('button', { name: 'Enviar' })).toHaveAttribute('type', 'submit');
  });

  it('shows each variant with its own look', () => {
    render(
      <>
        <Button>Principal</Button>
        <Button variant="outline">Contorno</Button>
        <Button variant="danger">Peligro</Button>
      </>
    );

    const looks = ['Principal', 'Contorno', 'Peligro'].map((name) => screen.getByRole('button', { name }).className);

    expect(new Set(looks).size).toBe(3);
  });
});
