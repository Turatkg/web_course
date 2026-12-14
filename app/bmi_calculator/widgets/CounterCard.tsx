import { bmiColors } from "../constants/bmi_colors";

interface CounterCardProps {
  label: string;
  value: number;
  unit?: string;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function CounterCard({ label, value, unit, min, max, onChange }: CounterCardProps) {
  const labelId = `counter-${label.toLowerCase()}`;

  return (
    <section
      className="rounded-2xl p-4 text-center sm:p-6"
      style={{ backgroundColor: bmiColors.card }}
      aria-labelledby={labelId}
    >
      <h2
        id={labelId}
        className="text-sm font-semibold tracking-[0.16em]"
        style={{ color: bmiColors.secondaryText }}
      >
        {label}
      </h2>
      <p className="mt-2 flex min-h-14 items-baseline justify-center gap-1">
        <span className="text-4xl font-extrabold tabular-nums sm:text-5xl" style={{ color: bmiColors.text }}>
          {value}
        </span>
        {unit && <span className="text-sm" style={{ color: bmiColors.secondaryText }}>{unit}</span>}
      </p>
      <div className="mt-4 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`${label}: азайтуу`}
          className="flex h-11 w-11 items-center justify-center rounded-full text-2xl font-medium text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          style={{ backgroundColor: bmiColors.counter }}
        >
          −
        </button>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`${label}: көбөйтүү`}
          className="flex h-11 w-11 items-center justify-center rounded-full text-2xl font-medium text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          style={{ backgroundColor: bmiColors.counter }}
        >
          +
        </button>
      </div>
    </section>
  );
}
