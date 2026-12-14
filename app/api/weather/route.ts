import type { HourlyForecast, WeatherModel } from "../../weather/models/weather_model";

const currentWeatherUrl = "https://api.openweathermap.org/data/2.5/weather";
const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast";

interface OpenWeatherForecastItem {
  dt: number;
  main?: { temp?: number };
  weather?: Array<{ main?: string }>;
}

function mapCondition(condition: string): HourlyForecast["weatherType"] {
  const normalized = condition.toLowerCase();
  if (normalized.includes("clear") || normalized.includes("sun")) return "sun";
  if (["rain", "drizzle", "thunder", "storm", "snow"].some((part) => normalized.includes(part))) return "rain";
  if (normalized.includes("few") || normalized.includes("partly")) return "cloud_sun";
  return "cloud";
}

function getMockWeather(cityName: string, coordinates?: { lat: number; lon: number }): WeatherModel {
  const city = coordinates
    ? "Сиздин жайгашкан жериңиз"
    : cityName.trim() || "Bishkek";
  const localHour = new Date().getHours();
  const startHour = Math.ceil(localHour / 3) * 3;
  const hourlyForecast: HourlyForecast[] = [
    { time: "азыр", temperature: 19, weatherType: "cloud_sun", isCurrent: true },
    ...Array.from({ length: 5 }, (_, index) => {
      const hour = (startHour + index * 3) % 24;
      return {
        time: `${String(hour).padStart(2, "0")}:00`,
        temperature: 20 - Math.floor(index / 2),
        weatherType: (index === 3 ? "rain" : index < 2 ? "sun" : "cloud") as HourlyForecast["weatherType"],
        isCurrent: false,
      };
    }),
  ];

  return {
    cityName: city,
    country: coordinates || ["bishkek", "osh", "karakol", "naryn", "talas", "batken", "jalal-abad"].includes(city.toLowerCase())
      ? "Кыргызстан"
      : "Демо маалымат",
    temperature: 19,
    condition: "Clouds",
    rainFall: "0 мм",
    windSpeed: 19,
    humidity: 64,
    date: new Intl.DateTimeFormat("ky-KG", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "Asia/Bishkek",
    }).format(new Date()),
    hourlyForecast,
    isDemo: true,
  };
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
    return Response.json(getMockWeather(city, hasCoordinates ? { lat: latitude!, lon: longitude! } : undefined));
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
      { time: "азыр", temperature: currentTemperature, weatherType: mapCondition(currentCondition), isCurrent: true },
      ...(Array.isArray(forecast.list) ? (forecast.list as OpenWeatherForecastItem[]).slice(0, 5).map((item) => ({
        time: new Intl.DateTimeFormat("ky-KG", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Bishkek",
        }).format(new Date(item.dt * 1000)),
        temperature: Math.round(item.main?.temp ?? currentTemperature),
        weatherType: mapCondition(item.weather?.[0]?.main ?? "Clouds"),
        isCurrent: false,
      })) : []),
    ];

    const rain = current.rain?.["1h"] ?? current.rain?.["3h"] ?? 0;
    const result: WeatherModel = {
      cityName: current.name ?? city,
      country: current.sys?.country ?? "",
      temperature: current.main?.temp ?? currentTemperature,
      condition: current.weather?.[0]?.description ?? currentCondition,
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
      isDemo: false,
    };
    return Response.json(result);
  } catch {
    return Response.json({ error: "Аба ырайы кызматын убактылуу колдонуу мүмкүн эмес. Кийинчерээк кайталаңыз." }, { status: 502 });
  }
}
