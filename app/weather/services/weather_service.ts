import type { WeatherModel } from "../models/weather_model";

export class WeatherServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "WeatherServiceError";
  }
}

export async function getWeatherByCity(
  city: string,
  signal?: AbortSignal,
): Promise<WeatherModel> {
  return requestWeather(`/api/weather?city=${encodeURIComponent(city)}`, signal);
}

export async function getWeatherByCoordinates(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<WeatherModel> {
  const query = new URLSearchParams({
    lat: String(latitude),
    lon: String(longitude),
  });
  return requestWeather(`/api/weather?${query.toString()}`, signal);
}

async function requestWeather(url: string, signal?: AbortSignal): Promise<WeatherModel> {
  let response: Response;

  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new WeatherServiceError("Интернет байланышын текшерип, кайра аракет кылыңыз.");
  }

  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "error" in payload &&
      typeof payload.error === "string"
        ? payload.error
        : "Аба ырайы маалыматын алуу мүмкүн болгон жок.";
    throw new WeatherServiceError(message);
  }

  return payload as WeatherModel;
}
