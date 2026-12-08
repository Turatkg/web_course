"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LessonHeader } from "../components/LessonHeader";
import { XylophoneKey } from "./XylophoneKey";

// 7 нотанын тизмеси — түстөрү Flutter'деги xylophone_screen.dart менен бирдей
const NOTES = [
  { number: 1, name: "До (C)", color: "#ef4020" },
  { number: 2, name: "Ре (D)", color: "#f97316" },
  { number: 3, name: "Ми (E)", color: "#facc15" },
  { number: 4, name: "Фа (F)", color: "#22c55e" },
  { number: 5, name: "Соль (G)", color: "#0d9488" },
  { number: 6, name: "Ля (A)", color: "#3b82f6" },
  { number: 7, name: "Си (B)", color: "#f933ea" },
] as const;

// "use client" — аудио ойнотуу жана клавиатура менен иштөө үчүн Client Component (StatefulWidget аналогу)
export default function XylophonePage() {
  // 7 нота үчүн 7 өзүнчө Audio объектти сактоочу шилтеме (Flutter'деги List<AudioPlayer> аналогу)
  const audioPlayersRef = useRef<HTMLAudioElement[]>([]);

  // Кайсы нота азыр басылып турганын көрсөтүүчү state (визуалдык эффект үчүн)
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Бет ачылганда 7 аудио файлды алдын ала жүктөп коюу (Flutter'деги initState + dispose аналогу)
  useEffect(() => {
    const players = NOTES.map((note) => {
      const audio = new Audio(`/xylophone/note_${note.number}.wav`);
      audio.preload = "auto";
      return audio;
    });
    audioPlayersRef.current = players;

    // Бет жабылганда үндөрдү токтотуп, эстутумду тазалоо (dispose)
    return () => {
      for (const audio of players) {
        audio.pause();
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Керектүү нотаны ойнотуучу функция (soundNumber: 1ден 7ге чейин)
  const playSound = useCallback((soundNumber: number) => {
    const player = audioPlayersRef.current[soundNumber - 1];
    if (!player) return;

    // Үн ойноп жаткан болсо дароо башына (0-секундага) кайтарып кайра ойнотобуз
    player.currentTime = 0;
    void player.play();

    // Баскычтын кыска жарк этүү эффектин иштетүү
    setActiveNote(soundNumber);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setActiveNote(null), 180);
  }, []);

  // Клавиатурадагы 1..7 сан баскычтары менен да ойноого мүмкүнчүлүк берүү
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const num = Number(event.key);
      if (num >= 1 && num <= NOTES.length) {
        playSound(num);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [playSound]);

  return (
    // Негизги фон: Flutter'деги #2b2b2b караңгы түсү
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#1f1f24] via-[#2b2b2b] to-[#17171b] text-white">
      {/* Жалпы сабак шапкасы */}
      <LessonHeader
        breadcrumbs={[{ label: "5-сабак: Xylophone App" }]}
        badgeText="Тапшырма 6"
        badgeTone="purple"
      />

      {/* Негизги бөлүк */}
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <section className="flex w-full max-w-4xl flex-col items-center rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-10">
          <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-purple-200">
            5-сабак • Audio & Colors
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Xylophone App
          </h1>

          <p className="mt-1.5 text-center text-sm text-slate-300">
            Түстүү баскычтарды чычкан менен басыңыз же клавиатурадан{" "}
            <span className="font-semibold text-white">1 – 7</span> сандарын
            териңиз
          </p>

          {/* 7 нота баскычы клавиатурадай туурасынан (1 → 7) жайгашат */}
          <div className="mt-8 flex w-full items-center justify-center gap-2 sm:gap-4">
            {NOTES.map((note) => (
              <XylophoneKey
                key={note.number}
                noteNumber={note.number}
                noteName={note.name}
                color={note.color}
                isActive={activeNote === note.number}
                onPlay={() => playSound(note.number)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
