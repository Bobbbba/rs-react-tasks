import type { SavedLocation, SavedLocationWithWeather, CurrentWeather } from '../types';

export type Action =
  | { type: 'ADD'; payload: SavedLocation }
  | { type: 'REMOVE'; payload: number }
  | { type: 'FETCH_START'; payload: number }
  | { type: 'FETCH_SUCCESS'; payload: { id: number; weather: CurrentWeather } }
  | { type: 'FETCH_ERROR'; payload: { id: number; error: string } };

export const initialState: SavedLocationWithWeather[] = [];

export function savedLocationsReducer(
  state: SavedLocationWithWeather[],
  action: Action,
): SavedLocationWithWeather[] {
  switch (action.type) {
    case 'ADD':
      if (state.some((loc) => loc.id === action.payload.id)) {
        return state;
      }
      return [
        ...state,
        {
          ...action.payload,
          status: 'idle',
        },
      ];

    case 'REMOVE':
      return state.filter((loc) => loc.id !== action.payload);

    case 'FETCH_START':
      return state.map((loc) =>
        loc.id === action.payload ? { ...loc, status: 'loading', error: undefined } : loc,
      );

    case 'FETCH_SUCCESS':
      return state.map((loc) =>
        loc.id === action.payload.id
          ? {
              ...loc,
              status: 'success',
              weather: action.payload.weather,
              error: undefined,
            }
          : loc,
      );

    case 'FETCH_ERROR':
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: 'error', error: action.payload.error }
          : loc,
      );

    default:
      return state;
  }
}
