import Image from "next/image";
import { LessonHeader } from "../components/LessonHeader";

// Server Component — ичинде өзгөрүүчү state жок (Flutter'деги StatelessWidget аналогу)
export default function ImRichPage() {
  return (
    // Негизги фон: Flutter'деги #ecb90b алтын түсүнүн веб-градиенти
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#f8cf38] via-[#ecb90b] to-[#d99e04] text-slate-950">
      {/* Жалпы сабак шапкасы */}
      <LessonHeader
        breadcrumbs={[{ label: "2-сабак: I'm Rich" }]}
        badgeText="Тапшырма 3"
        badgeTone="amber"
      />

      {/* Ортодогу негизги бөлүк */}
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-12">
        {/* Алмаздын артындагы жумшак жарык эффект */}
        <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-white/30 blur-3xl" />

        {/* Негизги карточка */}
        <section className="relative flex w-full max-w-2xl flex-col items-center rounded-3xl border border-amber-950/10 bg-white/25 px-8 py-12 text-center shadow-2xl shadow-amber-950/15 backdrop-blur-md sm:px-14 sm:py-16">
          <span className="rounded-full border border-slate-950/15 bg-white/50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-900">
            2-сабак • UI & Assets
          </span>

          {/* globals.css ичинде туташтырылган Sofia шрифти (font-sofia) */}
          <h1 className="font-sofia mt-5 text-5xl font-bold tracking-wide text-slate-950 sm:text-6xl">
            I&apos;m Rich
          </h1>



          {/* public/im_rich/images/diamond.png сүрөтү  */}
          <div className="relative mt-8 flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            <Image
              src="/im_rich/images/diamond.png"
              alt="Алмаз сүрөтү"
              width={320}
              height={320}
              priority
              className="h-full w-full object-contain drop-shadow-[0_24px_32px_rgba(15,23,42,0.28)] transition duration-500 hover:scale-110"
            />
          </div>


        </section>
      </main>
    </div>
  );
}
