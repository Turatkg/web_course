import type { ReactNode } from "react";

// Компонент сырттан кабыл алчу маалыматтар (Flutter'деги конструктор параметрлери)
interface ContactCardProps {
  icon: ReactNode; // Сол жактагы иконка
  label: string; // Кичине аталышы (мис: "Телефон")
  text: string; // Негизги текст (мис: "0 227 123 456")
}

// DRY (Don't Repeat Yourself) — Flutter'деги ContactCardWidget'тин веб аналогу
export function ContactCard({ icon, label, text }: ContactCardProps) {
  return (
    <div className="flex w-full items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-md shadow-teal-950/15">
      {/* Иконка блогу */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#056c5c]/10 text-[#056c5c]">
        {icon}
      </div>

      {/* Текст бөлүгү */}
      <div className="min-w-0 flex-1 text-left">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="truncate text-lg font-semibold text-[#056c5c] sm:text-xl">
          {text}
        </p>
      </div>
    </div>
  );
}
