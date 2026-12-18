import type { CurrentWeather } from '../types';

interface WeatherCardProps {
  city: string;
  weather: CurrentWeather;
  unit: 'C' | 'F';
  onSave?: () => void;
}

export function WeatherCard({ city, weather, unit, onSave }: WeatherCardProps) {
  const temp = unit === 'C' ? weather.temperature : (weather.temperature * 9) / 5 + 32;
  const tempSymbol = unit === 'C' ? '°C' : '°F';

  return (
    <div>
      <h3>{city}</h3>
      <p>
        Температура: {Math.round(temp)}
        {tempSymbol}
      </p>
      <p>Ветер: {weather.windSpeed} км/ч</p>
      {onSave && (
        <button type="button" onClick={onSave}>
          Сохранить
        </button>
      )}
    </div>
  );
}
