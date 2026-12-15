import { http, HttpResponse } from 'msw';
import type { GeocodingResponse, ForecastResponse } from '../types';

export const handlers = [
  http.get('https://geocoding-api.open-meteo.com/v1/search', ({ request }) => {
    const url = new URL(request.url);
    const name = url.searchParams.get('name') || 'Minsk';

    if (name === 'UnknownCity') {
      return HttpResponse.json({ results: [] });
    }

    const response: GeocodingResponse = {
      results: [
        {
          id: 625144,
          name,
          latitude: 53.9,
          longitude: 27.5667,
          country: 'Belarus',
          admin1: 'Minsk City',
        },
      ],
    };
    return HttpResponse.json(response);
  }),

  http.get('https://api.open-meteo.com/v1/forecast', ({ request }) => {
    const url = new URL(request.url);
    const lat = url.searchParams.get('latitude');
    const lon = url.searchParams.get('longitude');

    const response: ForecastResponse = {
      latitude: Number(lat),
      longitude: Number(lon),
      timezone: 'Europe/Minsk',
      current: {
        time: '2024-01-01T12:00',
        interval: 900,
        temperature_2m: 15,
        wind_speed_10m: 10,
        weather_code: 0,
      },
      current_units: {
        temperature_2m: '°C',
        wind_speed_10m: 'km/h',
        weather_code: 'wmo code',
      },
    };
    return HttpResponse.json(response);
  }),
];
