export type Unit = 'C' | 'F';
export interface SavedLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  unit: Unit;
}

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';

export interface CurrentWeather {
  temperature: number;
  windSpeed: number;
  weatherCode: number;
  time: string;
}

export interface SavedLocationWithWeather extends SavedLocation {
  status: FetchStatus;
  weather?: CurrentWeather;
  error?: string;
}

export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
  error?: boolean;
  reason?: string;
}

export interface ForecastResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current: {
    time: string;
    interval: number;
    temperature_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  current_units: {
    temperature_2m: string;
    wind_speed_10m: string;
    weather_code: string;
  };
}
