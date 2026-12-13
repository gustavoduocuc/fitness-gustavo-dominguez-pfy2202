import { render } from '@testing-library/react';
import { routes } from './routes';

// TODO: the shell shows nothing while the router starts; the table keeps the catch-all route last.

describe('The Route Table', () => {
  const shellRoute = routes[0];

  it('shows nothing while the router starts', () => {
    const HydrateFallback = shellRoute.HydrateFallback;

    const view = render(<HydrateFallback />);

    expect(view.container).toBeEmptyDOMElement();
  });

  it('keeps the catch-all route as the last child of the shell', () => {
    const { children: shellChildren } = shellRoute;

    expect(shellChildren.at(-1).path).toBe('*');
  });
});
