import type { GeocodingResponse, ForecastResponse, CurrentWeather } from '../types';

export async function searchCity(city: string, signal?: AbortSignal): Promise<GeocodingResponse> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ru&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Ошибка поиска города: ${res.status}`);
  return res.json();
}

export async function fetchWeather(
  lat: number,
  lon: number,
  signal?: AbortSignal,
): Promise<CurrentWeather> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,weather_code`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Ошибка загрузки погоды: ${res.status}`);
  const data: ForecastResponse = await res.json();
  return {
    temperature: data.current.temperature_2m,
    windSpeed: data.current.wind_speed_10m,
    weatherCode: data.current.weather_code,
    time: data.current.time,
  };
}
