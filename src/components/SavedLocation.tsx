import type { SavedLocationWithWeather } from '../types';

interface SavedLocationsProps {
  locations: SavedLocationWithWeather[];

  onRemove: (id: number) => void;
  onRefresh: (loc: SavedLocationWithWeather) => void;
}

export function SavedLocations({ locations, onRemove, onRefresh }: SavedLocationsProps) {
  if (locations.length === 0) {
    return <p>нет сохраненных мест</p>;
  }

  return (
    <section aria-label="Сохраненные места">
      <h2>Сохраненные места</h2>
      <ul>
        {locations.map((loc) => {
          const unit = loc.unit;
          const temp =
            loc.weather && unit === 'F'
              ? (loc.weather?.temperature * 9) / 5 + 32
              : loc.weather?.temperature;
          const tempSymbol = unit === 'C' ? '°C' : '°F';
          return (
            <li key={loc.id}>
              <h3>{loc.name}</h3>
              {loc.status === 'loading' && <p>Загрузка...</p>}
              {loc.status === 'error' && <p role="alert">{loc.error}</p>}
              {loc.status === 'success' && loc.weather && (
                <p>
                  {' '}
                  Температура: {Math.round(temp ?? 0)}
                  {tempSymbol} , ветер: {loc.weather.windSpeed} км/ч{' '}
                </p>
              )}
              <button type="button" onClick={() => onRefresh(loc)}>
                Обновить
              </button>
              <button type="button" onClick={() => onRemove(loc.id)}>
                Удалить
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
