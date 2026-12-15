/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { useState } from 'react';
import { WeatherCard } from './components/WeatherCard';
import { searchCity, fetchWeather } from './api/weatherApi';
import { SearchBar } from './components/SearchBar';
import type { CurrentWeather, FetchStatus } from './types';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [status, setStatus] = useState<FetchStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [unit] = useState<'C' | 'F'>('C');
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
    <div>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />

      {status === 'loading' && <p>Загрузка...</p>}
      {status === 'error' && <p role="alert">{error}</p>}
      {status === 'success' && weather && <WeatherCard city={city} weather={weather} unit={unit} />}
    </div>
  );
}

export default App;
