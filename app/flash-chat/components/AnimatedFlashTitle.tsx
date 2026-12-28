// Чагылган иконкасы (Flutter'деги Icons.bolt_rounded аналогу)
export function FlashBoltIcon({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`text-amber-500 ${className}`}
      aria-hidden="true"
    >
      <path d="M13 2 4.5 13.5h6L9.5 22l9-11.5h-6L13 2Z" />
    </svg>
  );
}

// "Flash Chat" жазуусунун ар бир тамгасын толкун сымал анимациялоочу компонент
export function AnimatedFlashTitle({ text = "Flash Chat" }: { text?: string }) {
  const characters = text.split("");

  return (
    <div className="inline-flex items-center justify-center gap-1">
      <FlashBoltIcon className="h-12 w-12 sm:h-14 sm:w-14" />
      <h1 className="flex items-center text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        {characters.map((char, index) =>
          char === " " ? (
            <span key={index} className="w-3" />
          ) : (
            <span
              key={index}
              className="animate-flash-wave"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              {char}
            </span>
          )
        )}
      </h1>
    </div>
  );
}
