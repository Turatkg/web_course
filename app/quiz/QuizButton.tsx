interface QuizButtonProps {
  text: string;
  color: "green" | "red";
  onClick: () => void;
}

const colors = {
  green: "bg-[#4cb050] shadow-emerald-950/20 hover:bg-[#43a047]",
  red: "bg-[#ef443a] shadow-red-950/20 hover:bg-[#e53935]",
};

export function QuizButton({ text, color, onClick }: QuizButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-16 w-full rounded-xl px-6 py-4 text-xl font-bold tracking-wide text-white shadow-lg transition duration-150 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] ${colors[color]}`}
    >
      {text}
    </button>
  );
}
