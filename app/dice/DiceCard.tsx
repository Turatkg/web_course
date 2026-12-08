import Image from "next/image";

// Компонент сырттан кабыл алчу параметрлер (Flutter'деги DiceWidget конструктору)
interface DiceCardProps {
  diceNumber: number; // Кубиктин учурдагы саны (1ден 6га чейин)
  rollId: number; // Ар бир ыргытууда өзгөрүп, анимацияны кайра иштетет (Flutter'деги ValueKey аналогу)
  label: string; // Кубиктин аталышы (мис: "Сол кубик")
  onRoll: () => void; // Басылганда иштей турган функция (Flutter'деги VoidCallback onTap)
}

// DRY — бир кубиктин көрүнүшүн жана анимациясын жасоочу жалпы компонент
export function DiceCard({ diceNumber, rollId, label, onRoll }: DiceCardProps) {
  return (
    <button
      type="button"
      onClick={onRoll}
      className="group flex flex-1 cursor-pointer flex-col items-center rounded-3xl border border-amber-950/10 bg-white/90 p-6 shadow-lg shadow-amber-950/10 transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-xl active:scale-95 sm:p-8"
      aria-label={`${label}: ${diceNumber}. Кайра ыргытуу үчүн басыңыз`}
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </span>

      {/* key={rollId} өзгөргөн сайын animate-dice-roll анимациясы кайрадан ойнойт */}
      <div
        key={rollId}
        className={`mt-4 flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40 ${
          rollId > 0 ? "animate-dice-roll" : ""
        }`}
      >
        <Image
          src={`/dice_app/images/dice_${diceNumber}.svg`}
          alt={`Кубик ${diceNumber}`}
          width={160}
          height={160}
          priority
          className="h-full w-full object-contain"
        />
      </div>

      <span className="mt-4 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
        Сан: {diceNumber}
      </span>
    </button>
  );
}
