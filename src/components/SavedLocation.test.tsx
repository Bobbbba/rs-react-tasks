/* oxlint-disable max-lines-per-function */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { SavedLocations } from './SavedLocation';
import type { SavedLocationWithWeather } from '../types';

const mockLoc: SavedLocationWithWeather = {
  id: 1,
  name: 'Минск',
  latitude: 53.9,
  longitude: 27.5,
  status: 'success',
  weather: { temperature: 15, windSpeed: 10, weatherCode: 0, time: '2024-01-01T12:00' },
  unit: 'C',
};

describe('SavedLocations', () => {
  it('показывает пустое состояние', () => {
    render(<SavedLocations locations={[]} onRemove={vi.fn()} onRefresh={vi.fn()} />);
    expect(screen.getByText(/нет сохраненных мест/iu)).toBeInTheDocument();
  });

  it('показывает локацию с погодой', () => {
    render(<SavedLocations locations={[mockLoc]} onRemove={vi.fn()} onRefresh={vi.fn()} />);
    expect(screen.getByText('Минск')).toBeInTheDocument();
    expect(screen.getByText(/температура: 15°c/iu)).toBeInTheDocument();
  });

  it('показывает loading для локации в статусе loading', () => {
    const loadingLoc: SavedLocationWithWeather = {
      ...mockLoc,
      status: 'loading',
      weather: undefined,
    };
    render(<SavedLocations locations={[loadingLoc]} onRemove={vi.fn()} onRefresh={vi.fn()} />);
    expect(screen.getByText(/загрузка/iu)).toBeInTheDocument();
  });

  it('вызывает onRemove при клике на «Удалить»', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    render(<SavedLocations locations={[mockLoc]} onRemove={onRemove} onRefresh={vi.fn()} />);
    await user.click(screen.getByRole('button', { name: /удалить/iu }));
    expect(onRemove).toHaveBeenCalledWith(1);
  });

  it('вызывает onRefresh при клике на «Обновить»', async () => {
    const user = userEvent.setup();
    const onRefresh = vi.fn();
    render(<SavedLocations locations={[mockLoc]} onRemove={vi.fn()} onRefresh={onRefresh} />);
    await user.click(screen.getByRole('button', { name: /обновить/iu }));
    expect(onRefresh).toHaveBeenCalledWith(mockLoc);
  });
  it('показывает температуру в °F, если unit === F', () => {
    const locF: SavedLocationWithWeather = { ...mockLoc, unit: 'F' };
    render(<SavedLocations locations={[locF]} onRemove={vi.fn()} onRefresh={vi.fn()} />);
    expect(screen.getByText(/температура: 59°f/iu)).toBeInTheDocument();
  });
});
