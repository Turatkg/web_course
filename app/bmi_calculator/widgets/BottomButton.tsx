import { bmiColors } from "../constants/bmi_colors";

interface BottomButtonProps {
  title: string;
  onClick: () => void;
}

export function BottomButton({ title, onClick }: BottomButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-16 w-full px-6 text-lg font-bold tracking-[0.12em] text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white active:brightness-95 sm:text-xl"
      style={{ backgroundColor: bmiColors.accent }}
    >
      {title}
    </button>
  );
}
