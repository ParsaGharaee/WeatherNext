"use client";

import { useState } from "react";

type Props = {
  onSearch: (city: string) => void;
};

export default function SearchCity({ onSearch }: Props) {
  const [city, setCity] = useState("");

  return (
    <div className="flex gap-2 mb-6">
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="نام شهر (مثلاً Tehran)"
        className="flex-1 rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
      />
      <button
        onClick={() => city && onSearch(city)}
        className="rounded-xl bg-sky-500 px-5 py-2 text-white font-semibold hover:bg-sky-600 transition"
      >
        جستجو
      </button>
    </div>
  );
}
