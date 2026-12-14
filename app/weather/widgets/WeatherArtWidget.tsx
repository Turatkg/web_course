import Image from "next/image";

interface WeatherArtWidgetProps {
  condition: string;
  size?: number;
}

export function WeatherArtWidget({ condition, size = 160 }: WeatherArtWidgetProps) {
  const normalized = condition.toLowerCase();
  const image = normalized.includes("clear") || normalized.includes("sun")
    ? "sun.png"
    : normalized.includes("thunder") || normalized.includes("storm")
      ? "rainy.png"
      : normalized.includes("rain") || normalized.includes("drizzle")
        ? "cludy.png"
        : normalized.includes("snow") || normalized.includes("fog") || normalized.includes("mist")
          ? "cloud.png"
          : normalized.includes("cloud")
            ? "cloud_sun.png"
            : "cludy.png";

  return (
    <Image
      src={`/weather_app/${image}`}
      alt={condition}
      width={size}
      height={size}
      className="object-contain drop-shadow-sm"
      priority
    />
  );
}
