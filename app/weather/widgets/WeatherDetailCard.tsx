import Image from "next/image";

interface WeatherDetailCardProps {
  image: "umbrella.png" | "wind.png" | "drop.png";
  title: string;
  value: string;
}

export function WeatherDetailCard({ image, title, value }: WeatherDetailCardProps) {
  return (
    <article className="flex items-center gap-3 rounded-2xl border px-3 py-2.5 shadow-sm backdrop-blur-sm sm:px-4" style={{ background: "rgba(255,255,255,.5)", borderColor: "rgba(255,255,255,.65)" }}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
        <Image src={`/weather_app/${image}`} alt="" width={24} height={24} />
      </span>
      <span className="text-sm font-semibold text-slate-700">{title}</span>
      <span className="ml-auto text-sm font-semibold text-slate-800">{value}</span>
    </article>
  );
}
