export interface HourlyForecast {
  time: string;
  temperature: number;
  weatherType: "cloud_sun" | "sun" | "cloud" | "rain";
  isCurrent: boolean;
}

export interface WeatherModel {
  cityName: string;
  country: string;
  temperature: number;
  condition: string;
  rainFall: string;
  windSpeed: number;
  humidity: number;
  date: string;
  hourlyForecast: HourlyForecast[];
  isDemo: boolean;
}
