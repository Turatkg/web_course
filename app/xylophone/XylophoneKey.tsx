// Бир ксилофон баскычы кабыл алчу параметрлер (Flutter'деги XylophoneWidget конструктору)
interface XylophoneKeyProps {
  noteNumber: number; // Нотанын номери (1..7)
  noteName: string; // Нотанын аталышы (До, Ре, Ми...)
  color: string; // Баскычтын негизги түсү (HEX)
  isActive: boolean; // Учурда басылып турганын көрсөтүүчү абал
  onPlay: () => void; // Басылганда үн чыгаруучу функция (onTap аналогу)
}

// DRY — 7 нотанын ар бирин бирдей стиль менен чийүүчү жалпы компонент
export function XylophoneKey({
  noteNumber,
  noteName,
  color,
  isActive,
  onPlay,
}: XylophoneKeyProps) {
  return (
    <button
      type="button"
      onClick={onPlay}
      style={{ backgroundColor: color }}
      className={`group relative flex h-16 w-full cursor-pointer items-center justify-between rounded-2xl px-6 text-white shadow-lg transition-all duration-150 hover:brightness-110 active:scale-[0.98] sm:h-[70px] ${
        isActive ? "scale-[0.98] brightness-125 ring-4 ring-white/50" : ""
      }`}
      aria-label={`${noteName} нотасын ойнотуу (${noteNumber}-клавиша)`}
    >
      {/* Сол жактагы ксилофондун декоративдик чекити + нота аты */}
      <div className="flex items-center gap-4">
        <span className="h-3 w-3 rounded-full bg-white/45 shadow-inner" />
        <span className="text-lg font-extrabold tracking-wide drop-shadow-sm sm:text-xl">
          {noteName}
        </span>
      </div>

      {/* Оң жактагы клавиатура номери (1..7) + декоративдик чекит */}
      <div className="flex items-center gap-4">
        <span className="rounded-lg bg-black/20 px-2.5 py-1 text-xs font-bold text-white/95">
          {noteNumber}
        </span>
        <span className="h-3 w-3 rounded-full bg-white/45 shadow-inner" />
      </div>
    </button>
  );
}
