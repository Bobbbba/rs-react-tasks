import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import App from './App';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('показывает погоду после поиска города', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/город/iu), 'Минск');
    await user.click(screen.getByRole('button', { name: /найти/iu }));

    expect(await screen.findByText(/температура: 15°c/iu)).toBeInTheDocument();
  });
  it('показывает ошибку, если город не найден', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/город/iu), 'UnknownCity');
    await user.click(screen.getByRole('button', { name: /найти/iu }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/не найден/iu);
  });
});
