import Image from "next/image";
import type { WeatherIcon } from "../models/weather_model";

interface WeatherArtWidgetProps {
  condition: string;
  icon: WeatherIcon;
  size?: number;
}

export function WeatherArtWidget({ condition, icon, size = 160 }: WeatherArtWidgetProps) {
  return (
    <Image
      src={`/weather_app/icons/${icon}.svg`}
      alt={condition}
      width={size}
      height={size}
      className="object-contain drop-shadow-sm"
      priority
    />
  );
}
