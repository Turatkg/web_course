import Image from "next/image";
import type { HourlyForecast } from "../models/weather_model";

interface HourlyForecastWidgetProps {
  hourlyList: HourlyForecast[];
}

const weatherImages = {
  cloud_sun: "cloud_sun.png",
  sun: "sun.png",
  cloud: "cloud.png",
  rain: "rainy.png",
} as const;

export function HourlyForecastWidget({ hourlyList }: HourlyForecastWidgetProps) {
  return (
    <section aria-labelledby="forecast-title" className="pt-1">
      <div className="flex items-center justify-between gap-3">
        <h2 id="forecast-title" className="text-sm font-bold text-slate-800">Бүгүн</h2>
        <span className="text-xs font-medium text-slate-700/70">Сааттык божомол</span>
      </div>
      <div className="mt-3 h-px bg-slate-800/20" />
      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {hourlyList.map((item, index) => (
          <article
            key={`${item.time}-${index}`}
            className={`flex w-[66px] shrink-0 flex-col items-center rounded-full border px-2 py-3 ${item.isCurrent ? "border-white bg-white/90 shadow-md" : "border-white/40 bg-white/30"}`}
            aria-label={`${item.time}, ${item.temperature} градус`}
          >
            <span className="text-[11px] font-medium text-slate-700">{item.time}</span>
            <Image
              src={`/weather_app/${weatherImages[item.weatherType]}`}
              alt=""
              width={34}
              height={34}
              className="my-2"
            />
            <span className="text-sm font-bold text-slate-800">{item.temperature}°</span>
          </article>
        ))}
      </div>
    </section>
  );
}
