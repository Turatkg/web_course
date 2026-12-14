import type { Gender } from "../models/bmi_calculator";
import { bmiColors } from "../constants/bmi_colors";

interface GenderCardProps {
  gender: Gender;
  selected: boolean;
  onSelect: (gender: Gender) => void;
}

const genderLabels: Record<Gender, string> = {
  male: "ЭРКЕК",
  female: "АЯЛ",
};

export function GenderCard({ gender, selected, onSelect }: GenderCardProps) {
  const symbol = gender === "male" ? "♂" : "♀";

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(gender)}
      className="flex min-h-36 flex-col items-center justify-center rounded-2xl border p-4 transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400 sm:min-h-44"
      style={{
        backgroundColor: selected ? bmiColors.activeCard : bmiColors.card,
        borderColor: selected ? bmiColors.accent : "transparent",
      }}
    >
      <span
        aria-hidden="true"
        className="text-5xl leading-none sm:text-6xl"
        style={{ color: selected ? bmiColors.text : bmiColors.secondaryText }}
      >
        {symbol}
      </span>
      <span
        className="mt-3 text-sm font-semibold tracking-[0.16em]"
        style={{ color: selected ? bmiColors.text : bmiColors.secondaryText }}
      >
        {genderLabels[gender]}
      </span>
    </button>
  );
}
