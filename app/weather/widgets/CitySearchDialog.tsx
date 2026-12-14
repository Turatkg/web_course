"use client";

import { useState, type FormEvent } from "react";

interface CitySearchDialogProps {
  onCitySelected: (city: string) => void;
  onClose: () => void;
}

const popularCities = ["Bishkek", "Osh", "Karakol", "Naryn", "Talas", "Jalal-Abad", "Batken", "Moscow"];

export function CitySearchDialog({ onCitySelected, onClose }: CitySearchDialogProps) {
  const [city, setCity] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = city.trim();
    if (query) onCitySelected(query);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/35 p-3 backdrop-blur-sm sm:items-center"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="city-search-title" className="w-full max-w-lg rounded-3xl bg-[#f0fdf4] p-5 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between">
          <h2 id="city-search-title" className="text-xl font-bold text-slate-800">Шаарды тандоо</h2>
          <button type="button" onClick={onClose} aria-label="Жабуу" className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-slate-500 hover:bg-white">×</button>
        </div>
        <form onSubmit={submit} className="mt-4 flex gap-2">
          <input
            autoFocus
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Шаардын аталышын жазыңыз"
            aria-label="Шаар"
            className="min-w-0 flex-1 rounded-xl border border-sky-900/15 bg-white px-4 py-3 text-slate-800 outline-none placeholder:text-slate-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-200"
          />
          <button type="submit" disabled={!city.trim()} className="rounded-xl bg-sky-700 px-4 py-3 font-semibold text-white hover:bg-sky-800 disabled:opacity-50">Издөө</button>
        </form>
        <p className="mt-5 text-sm font-semibold text-slate-600">Тез тандоо</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {popularCities.map((popularCity) => (
            <button key={popularCity} type="button" onClick={() => onCitySelected(popularCity)} className="rounded-full border border-sky-700/20 bg-white px-3 py-1.5 text-sm font-medium text-sky-800 transition hover:border-sky-700 hover:bg-sky-50">
              {popularCity}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
