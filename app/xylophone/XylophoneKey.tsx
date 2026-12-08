// Бир ксилофон баскычы кабыл алчу параметрлер (Flutter'деги XylophoneWidget конструктору)
interface XylophoneKeyProps {
  noteNumber: number; // Нотанын номери (1..7)
  noteName: string; // Нотанын аталышы (До, Ре, Ми...)
  color: string; // Баскычтын негизги түсү (HEX)
  isActive: boolean; // Учурда басылып турганын көрсөтүүчү абал
  onPlay: () => void; // Басылганда үн чыгаруучу функция (onTap аналогу)
}

// DRY — 7 нотанын ар бирин туурасынан (чыныгы ксилофондой) чийүүчү жалпы компонент
export function XylophoneKey({
  noteNumber,
  noteName,
  color,
  isActive,
  onPlay,
}: XylophoneKeyProps) {
  // Чыныгы ксилофондой солдон оңго карай бийиктиги акырындык менен кичирейет
  const barHeight = 340 - (noteNumber - 1) * 18;

  return (
    <button
      type="button"
      onClick={onPlay}
      style={{ backgroundColor: color, height: `${barHeight}px` }}
      className={`group relative flex flex-1 cursor-pointer flex-col items-center justify-between rounded-2xl px-2 py-5 text-white shadow-lg transition-all duration-150 hover:-translate-y-1 hover:brightness-110 active:translate-y-0.5 active:scale-[0.97] sm:px-3 ${
        isActive
          ? "translate-y-0.5 scale-[0.97] brightness-125 ring-4 ring-white/50"
          : ""
      }`}
      aria-label={`${noteName} нотасын ойнотуу (${noteNumber}-клавиша)`}
    >
      {/* Үстүнкү декоративдик чекит */}
      <span className="h-3 w-3 rounded-full bg-white/45 shadow-inner" />

      {/* Ортодогу нота аты жана клавиатура номери (1..7) */}
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="text-sm font-extrabold tracking-wide drop-shadow-sm sm:text-lg">
          {noteName}
        </span>
        <span className="rounded-lg bg-black/25 px-2.5 py-1 text-xs font-bold text-white/95 sm:text-sm">
          {noteNumber}
        </span>
      </div>

      {/* Төмөнкү декоративдик чекит */}
      <span className="h-3 w-3 rounded-full bg-white/45 shadow-inner" />
    </button>
  );
}
