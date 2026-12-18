import { describe, it, expect } from 'vitest';
import { savedLocationsReducer, initialState } from './savedLocationsWithWeather';
import type { SavedLocationWithWeather, SavedLocation, CurrentWeather } from '../types';

const mockLocation: SavedLocation = {
  id: 1,
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.5,
  unit: 'C',
};

const mockWeather: CurrentWeather = {
  temperature: 15,
  windSpeed: 10,
  weatherCode: 0,
  time: '2023-10-01T12:00:00Z',
};

const stateWithOneLocation: SavedLocationWithWeather[] = [
  {
    ...mockLocation,
    status: 'idle',
  },
];

describe('savedLocationsReducer — CRUD', () => {
  it('должен добавлять новую локацию со статусом idle', () => {
    const action = { type: 'ADD', payload: mockLocation } as const;
    const newState = savedLocationsReducer(initialState, action);

    expect(newState).toHaveLength(1);
    expect(newState[0]).toEqual({
      ...mockLocation,
      status: 'idle',
    });
  });

  it('не должен добавлять дубликат локации', () => {
    const action = { type: 'ADD', payload: mockLocation } as const;
    const newState = savedLocationsReducer(stateWithOneLocation, action);

    expect(newState).toHaveLength(1);
  });

  it('должен удалять локацию по id', () => {
    const action = { type: 'REMOVE', payload: mockLocation.id } as const;
    const newState = savedLocationsReducer(stateWithOneLocation, action);

    expect(newState).toHaveLength(0);
  });
});

describe('savedLocationsReducer — fetch lifecycle', () => {
  it('должен менять статус на loading при FETCH_START', () => {
    const action = { type: 'FETCH_START', payload: mockLocation.id } as const;
    const newState = savedLocationsReducer(stateWithOneLocation, action);

    expect(newState[0].status).toBe('loading');
    expect(newState[0].error).toBeUndefined();
  });

  it('должен сохранять погоду и менять статус на success при FETCH_SUCCESS', () => {
    const loadingState = savedLocationsReducer(stateWithOneLocation, {
      type: 'FETCH_START',
      payload: mockLocation.id,
    });

    const action = {
      type: 'FETCH_SUCCESS',
      payload: { id: mockLocation.id, weather: mockWeather },
    } as const;

    const newState = savedLocationsReducer(loadingState, action);

    expect(newState[0].status).toBe('success');
    expect(newState[0].weather).toEqual(mockWeather);
  });

  it('должен сохранять текст ошибки и менять статус на error при FETCH_ERROR', () => {
    const errorMessage = 'Network error';

    const action = {
      type: 'FETCH_ERROR',
      payload: { id: mockLocation.id, error: errorMessage },
    } as const;

    const newState = savedLocationsReducer(stateWithOneLocation, action);

    expect(newState[0].status).toBe('error');
    expect(newState[0].error).toEqual(errorMessage);
  });
});
