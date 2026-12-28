import Image from "next/image";
import type { Continent } from "../data";

interface ContinentCardProps {
  continent: Continent;
  onSelect: (continent: Continent) => void;
}

// Бир континенттин карточкасы (Flutter'деги ContinentCard аналогу)
export function ContinentCard({ continent, onSelect }: ContinentCardProps) {
  const isReady = continent.questions.length > 0;

  return (
    <button
      type="button"
      onClick={() => onSelect(continent)}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-200 ${
        isReady
          ? "border-emerald-200/80 shadow-sm hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10"
          : "border-slate-200/80 opacity-80 hover:border-slate-300"
      }`}
    >
      {/* Карточканын үстүнкү аталышы */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/90 px-4 py-3">
        <span className="text-base font-bold text-slate-900 transition-colors group-hover:text-emerald-700">
          {continent.name}
        </span>

        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            isReady
              ? "bg-emerald-600 text-white"
              : "bg-slate-200 text-slate-600"
          }`}
        >
          {isReady ? `${continent.questions.length} суроо` : "Жакында"}
        </span>
      </div>

      {/* Континенттин карта сүрөтү */}
      <div className="relative flex h-44 w-full items-center justify-center bg-white p-4">
        <Image
          src={continent.imagePath}
          alt={continent.name}
          width={240}
          height={160}
          className={`h-full w-full object-contain transition-transform duration-300 ${
            isReady ? "group-hover:scale-105" : "opacity-45 grayscale-[30%]"
          }`}
        />
      </div>
    </button>
  );
}
