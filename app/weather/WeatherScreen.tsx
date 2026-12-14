"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LessonHeader } from "../components/LessonHeader";
import { appColors } from "./constants/app_colors";
import type { WeatherModel } from "./models/weather_model";
import { getWeatherByCity, getWeatherByCoordinates, WeatherServiceError } from "./services/weather_service";
import { CitySearchDialog } from "./widgets/CitySearchDialog";
import { HourlyForecastWidget } from "./widgets/HourlyForecastWidget";
import { WeatherArtWidget } from "./widgets/WeatherArtWidget";
import { WeatherDetailCard } from "./widgets/WeatherDetailCard";

export function WeatherScreen() {
  const [weather, setWeather] = useState<WeatherModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const requestController = useRef<AbortController | null>(null);

  const loadWeather = useCallback(async (loader: (signal: AbortSignal) => Promise<WeatherModel>) => {
    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;
    setLoading(true);
    setError(null);

    try {
      const result = await loader(controller.signal);
      if (!controller.signal.aborted) setWeather(result);
    } catch (cause) {
      if (controller.signal.aborted) return;
      setError(cause instanceof WeatherServiceError ? cause.message : "Маалыматты жүктөөдө ката кетти.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadWeather((signal) => getWeatherByCity("Bishkek", signal));
    }, 0);
    return () => {
      window.clearTimeout(timeoutId);
      requestController.current?.abort();
    };
  }, [loadWeather]);

  function chooseCity(city: string) {
    setSearchOpen(false);
    void loadWeather((signal) => getWeatherByCity(city, signal));
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setError("Бул браузер жайгашкан жерди аныктоону колдобойт.");
      return;
    }

    requestController.current?.abort();
    const controller = new AbortController();
    requestController.current = controller;
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (controller.signal.aborted) return;
        void loadWeather((signal) => getWeatherByCoordinates(
          position.coords.latitude,
          position.coords.longitude,
          signal,
        ));
      },
      () => {
        if (controller.signal.aborted) return;
        setLoading(false);
        setError("Жайгашкан жерге уруксат берилген жок же аныктоо мүмкүн болбоду.");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }

  return (
    <div className="flex min-h-screen flex-col text-slate-800" style={{ background: `linear-gradient(180deg, ${appColors.gradientTop}, ${appColors.gradientMiddle} 52%, ${appColors.gradientBottom})` }}>
      <LessonHeader
        breadcrumbs={[{ label: "8-сабак: Weather App" }]}
        badgeText="Тапшырма 9"
        badgeTone="blue"
        trailingActions={
          <>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Шаарды издөө"
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-800 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              <Image src="/weather_app/icons/search.svg" alt="" width={24} height={24} />
            </button>
            <button
              type="button"
              onClick={useCurrentLocation}
              aria-label="Учурдагы жайгашкан жер"
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-800 transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              <Image src="/weather_app/icons/my_location.svg" alt="" width={24} height={24} />
            </button>
          </>
        }
      />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-8 sm:px-6">
        {weather && (
          <section aria-label="Учурдагы аба ырайы" className="pt-1">
            <h1 className="max-w-full break-words text-3xl font-medium leading-tight text-slate-800 sm:text-4xl">
              {weather.cityName},<br />{weather.country}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-700">{weather.date}</p>

            <div className="relative mt-3 flex min-h-40 items-center justify-center sm:min-h-48">
              {loading ? (
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-800/20 border-t-slate-800" role="status" aria-label="Аба ырайы жүктөлүүдө" />
              ) : (
                <div className="flex items-center justify-center gap-2 sm:gap-5">
                  <WeatherArtWidget condition={weather.condition} icon={weather.icon} size={150} />
                  <div className="min-w-0">
                    <p className="whitespace-nowrap text-6xl font-bold leading-none tracking-tight sm:text-7xl">
                      {Math.round(weather.temperature)}<sup className="ml-1 align-top text-xl font-medium">°C</sup>
                    </p>
                    <p className="mt-3 max-w-36 capitalize text-lg font-medium leading-snug sm:text-xl">{weather.condition}</p>
                  </div>
                </div>
              )}
            </div>

          </section>
        )}

        {error && (
          <div role="alert" className="mt-4 flex items-start justify-between gap-3 rounded-2xl border border-red-800/10 bg-red-50/90 px-4 py-3 text-sm text-red-800 shadow-sm">
            <p>{error}</p>
            <button type="button" onClick={() => void loadWeather((signal) => getWeatherByCity(weather?.cityName ?? "Bishkek", signal))} className="shrink-0 font-bold underline underline-offset-2">Кайталоо</button>
          </div>
        )}

        {weather && (
          <div className="mt-1 grid gap-2.5">
            <WeatherDetailCard icon="umbrella" title="Жаан-чачын" value={weather.rainFall} />
            <WeatherDetailCard icon="wind" title="Шамал" value={`${weather.windSpeed} км/саат`} />
            <WeatherDetailCard icon="humidity" title="Нымдуулук" value={`${weather.humidity}%`} />
          </div>
        )}

        {weather && <div className="mt-5"><HourlyForecastWidget hourlyList={weather.hourlyForecast} /></div>}
      </main>

      {searchOpen && <CitySearchDialog onCitySelected={chooseCity} onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
