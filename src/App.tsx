/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
/* oxlint-disable max-lines-per-function */
import { useCallback, useState, useEffect, useReducer } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { SavedLocations } from './components/SavedLocation';
import { searchCity, fetchWeather } from './api/weatherApi';
import { savedLocationsReducer } from './reducers/savedLocationsWithWeather';
import { useLocalStorage } from './hooks/useLocalStorage';
import { UnitToggle } from './components/UnitToggle';
import { ErrorBoundary } from './components/ErrorBoundary';

import type { CurrentWeather, FetchStatus, SavedLocation, SavedLocationWithWeather } from './types';

function App() {
  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    'saved-locations',
    [],
  );

  const [locations, dispatch] = useReducer(
    savedLocationsReducer,
    storedLocations.map((loc) => ({ ...loc, status: 'idle' as FetchStatus })),
  );

  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [status, setStatus] = useState<FetchStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<'C' | 'F'>('C');

  useEffect(() => {
    setStoredLocations(
      locations.map(({ id, name, latitude, longitude, country }) => ({
        id,
        name,
        latitude,
        longitude,
        country,
      })),
    );
  }, [locations, setStoredLocations]);

  const loadWeatherForLocation = useCallback(async (loc: SavedLocationWithWeather) => {
    dispatch({ type: 'FETCH_START', payload: loc.id });
    try {
      const w = await fetchWeather(loc.latitude, loc.longitude);
      dispatch({ type: 'FETCH_SUCCESS', payload: { id: loc.id, weather: w } });
    } catch (e) {
      dispatch({
        type: 'FETCH_ERROR',
        payload: { id: loc.id, error: e instanceof Error ? e.message : 'Ошибка' },
      });
    }
  }, []);
  useEffect(() => {
    locations.forEach((loc) => {
      if (loc.status === 'idle') {
        void loadWeatherForLocation(loc);
      }
    });
  }, [locations, loadWeatherForLocation]);

  const handleSearch = async (query: string) => {
    setCity(query);
    setStatus('loading');
    setError(null);
    setWeather(null);
    try {
      const geo = await searchCity(query);
      if (!geo.results || geo.results.length === 0) {
        throw new Error('Город не найден');
      }
      const { latitude, longitude, name } = geo.results[0];
      setCity(name);
      const w = await fetchWeather(latitude, longitude);
      setWeather(w);
      setStatus('success');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Неизвестная ошибка');
      setStatus('error');
    }
  };
  return (
    <ErrorBoundary>
      <div>
        <h1>Weather Dashboard</h1>
        <UnitToggle unit={unit} onChange={setUnit} />
        <SearchBar onSearch={handleSearch} />

        {status === 'loading' && <p>Загрузка...</p>}
        {status === 'error' && <p role="alert">{error}</p>}
        {status === 'success' && weather && (
          <WeatherCard city={city} weather={weather} unit={unit} />
        )}
        <SavedLocations
          locations={locations}
          unit={unit}
          onRemove={(id) => dispatch({ type: 'REMOVE', payload: id })}
        />
      </div>
    </ErrorBoundary>
  );
}

export default App;
