import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('вызывает onSearch при сабмите с введённым городом', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await user.type(screen.getByLabelText(/город/iu), 'Минск');
    await user.click(screen.getByRole('button', { name: /найти/iu }));

    expect(onSearch).toHaveBeenCalledWith('Минск');
  });

  it('не вызывает onSearch при пустом вводе', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await user.click(screen.getByRole('button', { name: /найти/iu }));

    expect(onSearch).not.toHaveBeenCalled();
  });

  it('обрезает пробелы вокруг введённого города', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);

    await user.type(screen.getByLabelText(/город/iu), '  Минск  ');
    await user.click(screen.getByRole('button', { name: /найти/iu }));

    expect(onSearch).toHaveBeenCalledWith('Минск');
  });
});
