import type { HourlyForecast, WeatherIcon, WeatherModel } from "../../weather/models/weather_model";

const currentWeatherUrl = "https://api.openweathermap.org/data/2.5/weather";
const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast";

interface OpenWeatherForecastItem {
  dt: number;
  main?: { temp?: number };
  weather?: Array<{ main?: string; icon?: string }>;
}

function mapWeatherIcon(iconCode?: string, condition = ""): WeatherIcon {
  const code = iconCode?.slice(0, 2);
  const isNight = iconCode?.endsWith("n") ?? false;

  switch (code) {
    case "01": return isNight ? "clear-night" : "clear-day";
    case "02": return isNight ? "partly-cloudy-night" : "partly-cloudy-day";
    case "03":
    case "04": return isNight ? "overcast-night" : "overcast-day";
    case "09":
    case "10": return "rain";
    case "11": return isNight ? "thunderstorms-night-rain" : "thunderstorms-day-rain";
    case "13": return "snow";
    case "50": return isNight ? "fog-night" : "fog-day";
  }

  const normalized = condition.toLowerCase();
  if (normalized.includes("snow")) return "snow";
  if (["rain", "drizzle"].some((part) => normalized.includes(part))) return "rain";
  if (["thunder", "storm"].some((part) => normalized.includes(part))) return "thunderstorms-day-rain";
  if (["fog", "mist", "haze"].some((part) => normalized.includes(part))) return "fog-day";
  if (normalized.includes("clear")) return "clear-day";
  if (normalized.includes("few") || normalized.includes("partly")) return "partly-cloudy-day";
  return "overcast-day";
}

async function fetchWeather(url: URL): Promise<Response> {
  return fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const city = requestUrl.searchParams.get("city")?.trim() ?? "";
  const rawLat = requestUrl.searchParams.get("lat");
  const rawLon = requestUrl.searchParams.get("lon");
  const hasCoordinates = rawLat !== null && rawLon !== null;
  const latitude = hasCoordinates ? Number(rawLat) : null;
  const longitude = hasCoordinates ? Number(rawLon) : null;

  if (!city && !hasCoordinates) {
    return Response.json({ error: "Шаардын атын же жайгашкан жерди тандаңыз." }, { status: 400 });
  }
  if (hasCoordinates && (
    latitude === null || longitude === null || !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180
  )) {
    return Response.json({ error: "Жайгашкан жердин координаттары туура эмес." }, { status: 400 });
  }
  if (city.length > 100) {
    return Response.json({ error: "Шаардын аталышы өтө узун." }, { status: 400 });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "OpenWeather API ачкычы конфигурацияланган эмес. .env.local файлына OPENWEATHER_API_KEY кошуңуз." },
      { status: 503 },
    );
  }

  const locationParams = new URLSearchParams({ appid: apiKey, units: "metric" });
  if (hasCoordinates) {
    locationParams.set("lat", String(latitude));
    locationParams.set("lon", String(longitude));
  } else {
    locationParams.set("q", city);
  }

  try {
    const [currentResponse, forecastResponse] = await Promise.all([
      fetchWeather(new URL(`${currentWeatherUrl}?${locationParams.toString()}`)),
      fetchWeather(new URL(`${forecastUrl}?${locationParams.toString()}&cnt=6`)),
    ]);
    const current = await currentResponse.json();

    if (currentResponse.status === 404) {
      return Response.json({ error: "Мындай шаар табылган жок. Аталышын текшерип көрүңүз." }, { status: 404 });
    }
    if (!currentResponse.ok) {
      return Response.json({ error: "Аба ырайы кызматынан маалымат алуу мүмкүн болгон жок." }, { status: 502 });
    }

    const forecast = forecastResponse.ok ? await forecastResponse.json() : { list: [] };
    const currentCondition = current.weather?.[0]?.main ?? "Clouds";
    const currentTemperature = Math.round(current.main?.temp ?? 19);
    const hourlyForecast: HourlyForecast[] = [
      {
        time: "азыр",
        temperature: currentTemperature,
        icon: mapWeatherIcon(current.weather?.[0]?.icon, currentCondition),
        isCurrent: true,
      },
      ...(Array.isArray(forecast.list) ? (forecast.list as OpenWeatherForecastItem[]).slice(0, 5).map((item) => ({
        time: new Intl.DateTimeFormat("ky-KG", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Bishkek",
        }).format(new Date(item.dt * 1000)),
        temperature: Math.round(item.main?.temp ?? currentTemperature),
        icon: mapWeatherIcon(item.weather?.[0]?.icon, item.weather?.[0]?.main),
        isCurrent: false,
      })) : []),
    ];

    const rain = current.rain?.["1h"] ?? current.rain?.["3h"] ?? 0;
    const result: WeatherModel = {
      cityName: current.name ?? city,
      country: current.sys?.country ?? "",
      temperature: current.main?.temp ?? currentTemperature,
      condition: current.weather?.[0]?.description ?? currentCondition,
      icon: mapWeatherIcon(current.weather?.[0]?.icon, currentCondition),
      rainFall: `${rain} мм`,
      windSpeed: Math.round((current.wind?.speed ?? 0) * 3.6),
      humidity: current.main?.humidity ?? 0,
      date: new Intl.DateTimeFormat("ky-KG", {
        weekday: "short",
        month: "short",
        day: "numeric",
        timeZone: "Asia/Bishkek",
      }).format(new Date()),
      hourlyForecast,
    };
    return Response.json(result);
  } catch {
    return Response.json({ error: "Аба ырайы кызматын убактылуу колдонуу мүмкүн эмес. Кийинчерээк кайталаңыз." }, { status: 502 });
  }
}
