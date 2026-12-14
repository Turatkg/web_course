import { bmiColors } from "../constants/bmi_colors";

interface HeightCardProps {
  height: number;
  onChange: (height: number) => void;
}

export function HeightCard({ height, onChange }: HeightCardProps) {
  return (
    <section
      className="flex flex-col justify-center rounded-2xl p-5 sm:p-7"
      style={{ backgroundColor: bmiColors.card }}
      aria-labelledby="height-label"
    >
      <label
        id="height-label"
        htmlFor="height-range"
        className="text-center text-sm font-semibold tracking-[0.16em]"
        style={{ color: bmiColors.secondaryText }}
      >
        БОЙДУН УЗУНДУГУ
      </label>
      <p className="mt-2 text-center">
        <output
          htmlFor="height-range"
          className="text-5xl font-extrabold tabular-nums"
          style={{ color: bmiColors.text }}
        >
          {height}
        </output>{" "}
        <span className="text-lg font-medium" style={{ color: bmiColors.secondaryText }}>
          см
        </span>
      </p>
      <input
        id="height-range"
        type="range"
        min={100}
        max={220}
        step={1}
        value={height}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label="Бойдун узундугу, сантиметр"
        className="mt-5 h-2 w-full cursor-pointer accent-pink-500"
        style={{ accentColor: bmiColors.accent }}
      />
      <div className="mt-2 flex justify-between text-xs" style={{ color: bmiColors.secondaryText }}>
        <span>100 см</span>
        <span>220 см</span>
      </div>
    </section>
  );
}
