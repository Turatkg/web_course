export type WeatherIcon =
  | "clear-day"
  | "clear-night"
  | "partly-cloudy-day"
  | "partly-cloudy-night"
  | "overcast"
  | "overcast-day"
  | "overcast-night"
  | "rain"
  | "thunderstorms-day-rain"
  | "thunderstorms-night-rain"
  | "snow"
  | "fog-day"
  | "fog-night";

export interface HourlyForecast {
  time: string;
  temperature: number;
  icon: WeatherIcon;
  isCurrent: boolean;
}

export interface WeatherModel {
  cityName: string;
  country: string;
  temperature: number;
  condition: string;
  icon: WeatherIcon;
  rainFall: string;
  windSpeed: number;
  humidity: number;
  date: string;
  hourlyForecast: HourlyForecast[];
}
